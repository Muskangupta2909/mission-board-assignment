from django.urls import include, path
from rest_framework.routers import DefaultRouter

from tasks.views import LabelViewSet, TaskViewSet

router = DefaultRouter()
router.register(r"labels", LabelViewSet, basename="label")
router.register(r"tasks", TaskViewSet, basename="task")

urlpatterns = [
    path("", include(router.urls)),
]
