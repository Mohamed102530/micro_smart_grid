import csv
import os
import django
from datetime import datetime

# 1. إعداد بيئة ديجانجو
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from api.models import EnergyReading

def run_seed_from_csv():
    # اسم الملف اللي نزلناه من Colab
    file_path = 'energy_data.csv'
    
    if not os.path.exists(file_path):
        print(f"❌ الملف غير موجود! تأكد إن ملف {file_path} موجود جنب manage.py")
        return

    print("🧹 جاري تنظيف قاعدة البيانات من البيانات القديمة...")
    EnergyReading.objects.all().delete()

    print(f"🚀 جاري قراءة البيانات الحقيقية من {file_path}...")
    
    readings = []
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            for row in reader:
                # إنشاء object بناءً على داتا الـ CSV
                reading = EnergyReading(
                    timestamp=row['timestamp'], # الصيغة اللي عملناها في Colab (ISO)
                    unit_id=row['unit_id'],
                    consumption=float(row['consumption']),
                    voltage=float(row['voltage']),
                    current=float(row['current'])
                )
                readings.append(reading)
                
                # رفع البيانات في مجموعات (Chunks) عشان الذاكرة متتعبش
                if len(readings) >= 2000:
                    EnergyReading.objects.bulk_create(readings)
                    readings = []
                    print("✅ تم رفع مجموعة بيانات (2000 سطر)...")

            # رفع أي بيانات متبقية
            if readings:
                EnergyReading.objects.bulk_create(readings)

        print(f"✅ مبروك! قاعدة البيانات دلوقتى فيها {EnergyReading.objects.count()} قراءة حقيقية.")
        print(f"📊 إجمالي عدد العدادات: {EnergyReading.objects.values('unit_id').distinct().count()}")

    except Exception as e:
        print(f"❌ حصلت مشكلة أثناء الرفع: {e}")

if __name__ == "__main__":
    run_seed_from_csv()