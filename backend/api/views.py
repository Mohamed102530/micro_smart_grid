from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.conf import settings
from .models import EnergyReading
from .serializers import EnergyReadingSerializer
import joblib
import numpy as np
import os
from datetime import datetime, timedelta

# --- 1. ViewSet الأساسي: يرسل 1000 قراءة فعلي ---
class EnergyReadingViewSet(viewsets.ModelViewSet):
    queryset = EnergyReading.objects.all() 
    serializer_class = EnergyReadingSerializer

    def get_queryset(self):
        unit_id = self.request.query_params.get("unit_id")
        # ترتيب تنازلي لجلب أحدث البيانات
        qs = EnergyReading.objects.all().order_by('-timestamp')
        
        if unit_id:
            # ✅ تم التعديل لإرسال آخر 1000 قراءة للعداد المختار
            return qs.filter(unit_id=unit_id)[:1000]
        
        # لو مفيش عداد محدد، بنجيب آخر 1000 قراءة من كل العدادات (لتحليل الشبكة الكلي)
        return qs[:1000]

# --- 2. الدالة المحركة للتوقعات ---
def generate_model_predictions(model_filename, unit_id=None):
    if not unit_id:
        return []

    model_path = os.path.join(settings.BASE_DIR, '../ml/saved_models', f'{model_filename}.joblib')
    
    if not os.path.exists(model_path):
        return None

    try:
        model = joblib.load(model_path)
        now = datetime.now()
        predictions = []
        
        # ✅ حساب الـ Multiplier بناءً على آخر 50 قراءة لضمان دقة الربط
        last_readings = EnergyReading.objects.filter(unit_id=unit_id).order_by('-timestamp')[:50]
        multiplier = 1.0 
        
        if last_readings.exists():
            avg_val = sum(r.consumption for r in last_readings) / last_readings.count()
            # نفترض أن الموديل تدرب على متوسط 30، فنقوم بعمل Scaling للقيم الحقيقية للعداد
            multiplier = avg_val / 30.0 if avg_val > 0 else 1.0

        # توقع الـ 24 ساعة القادمة (زودناها لـ 24 عشان الداتا بقت 1000)
        for i in range(1, 25):
            future = now + timedelta(hours=i)
            features = np.array([[future.hour, future.weekday(), future.month]])
            
            raw_pred = model.predict(features)[0]
            # ضرب التوقع في الـ multiplier عشان الخط البرتقالي يركب فوق الأخضر
            final_pred = raw_pred * multiplier
            
            predictions.append({
                "time": future.strftime("%H:00"),
                "full_date": future.strftime("%Y-%m-%d %H:00"),
                "prediction": round(float(final_pred), 2),
            })
        return predictions
    except Exception as e:
        print(f"Prediction Error: {e}")
        return None

# --- 3. Endpoints التوقعات ---
@api_view(["GET"])
def predict_linear(request):
    unit_id = request.query_params.get('unit_id', None)
    data = generate_model_predictions('linear_regression', unit_id)
    return Response(data)

@api_view(["GET"])
def predict_random_forest(request):
    unit_id = request.query_params.get('unit_id', None)
    data = generate_model_predictions('random_forest', unit_id)
    return Response(data)

@api_view(["GET"])
def predict_gradient_boost(request):
    unit_id = request.query_params.get('unit_id', None)
    data = generate_model_predictions('gradient_boosting', unit_id)
    return Response(data)

# --- 4. دالة التدريب (تأخذ في الاعتبار الـ 50 عداد) ---
@api_view(["POST"])
def train_model(request):
    from sklearn.ensemble import GradientBoostingRegressor
    # التدريب على كل الداتا المتاحة من الـ 50 عداد
    readings = EnergyReading.objects.all()
    if readings.count() < 100: 
        return Response({"error": "Need at least 100 readings to train properly"}, status=400)
    
    X, y = [], []
    for r in readings:
        X.append([r.timestamp.hour, r.timestamp.weekday(), r.timestamp.month])
        y.append(r.consumption)
        
    model = GradientBoostingRegressor(n_estimators=100, random_state=42)
    model.fit(np.array(X), np.array(y))
    
    save_path = os.path.join(settings.BASE_DIR, '../ml/saved_models/gradient_boosting.joblib')
    os.makedirs(os.path.dirname(save_path), exist_ok=True)
    joblib.dump(model, save_path)
    
    return Response({"message": f"Trained successfully on {readings.count()} records."})