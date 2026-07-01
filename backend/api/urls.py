from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register("readings", views.EnergyReadingViewSet)

urlpatterns = [
    path("", include(router.urls)),
    
    # 1. المسارات الجديدة اللي الـ Frontend محتاجها
    path("predict/linear/", views.predict_linear, name="predict_linear"),
    path("predict/random-forest/", views.predict_random_forest, name="predict_rf"),
    path("predict/gradient-boost/", views.predict_gradient_boost, name="predict_gb"),
    
    # 2. تحديث المسار القديم أو حذفه 
    # لو لسه محتاج كلمة predictions/ تشاور على حاجة، خليها تشاور على الـ Gradient Boost مثلاً
    path("predictions/", views.predict_gradient_boost), 
    
    path("train/", views.train_model),
]