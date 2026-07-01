# config/settings.py
import os
from pathlib import Path

# ==== Base ====
BASE_DIR = Path(__file__).resolve().parent.parent
SECRET_KEY = "dev-secret-key-change-in-production"
DEBUG = True
ALLOWED_HOSTS = ["*"]

# ==== Installed Apps ====
INSTALLED_APPS = [
    "corsheaders",          # أداة الربط مع الفرونت إند
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "rest_framework",       # مكتبة الـ API
    "api",                  # تطبيق المشروع الخاص بك
]

# ==== Middleware ====
MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",           # يجب أن يكون أول سطر للربط
    "django.middleware.security.SecurityMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",       # سطر واحد فقط هنا
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

# ==== CORS Settings ====
# هذا السطر يسمح لمتصفح الـ React (Port 3000) بالوصول لبيانات الدجانغو
CORS_ALLOW_ALL_ORIGINS = True

# ==== Root URL ====
ROOT_URLCONF = "config.urls"

# ==== Database ====
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": BASE_DIR / "db.sqlite3",
    }
}

# ==== Templates ====
TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.debug",
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

# ==== Static files ====
STATIC_URL = "/static/"

# ==== Default primary key field type ====
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

# # ==== DRF Settings ====
# REST_FRAMEWORK = {
#     "DEFAULT_PAGINATION_CLASS": "rest_framework.pagination.PageNumberPagination",
#     "PAGE_SIZE": 100,
# }

# ==== ML Model Path ====
# تأكد أن مجلد ml موجود بجانب مجلد backend
ML_MODEL_PATH = BASE_DIR.parent / "ml" / "model.joblib"