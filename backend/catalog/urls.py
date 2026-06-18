from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ComponentViewSet, BuildViewSet, CompatibilityAPIView

router = DefaultRouter()
router.register("components", ComponentViewSet)
router.register("builds", BuildViewSet)

urlpatterns = [
    path("", include(router.urls)),
    path("check-compatibility/", CompatibilityAPIView.as_view(), name="standalone-compatibility-check"),
]