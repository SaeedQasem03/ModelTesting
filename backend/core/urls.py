from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TestingSessionViewSet

router = DefaultRouter()
router.register(r'sessions', TestingSessionViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
