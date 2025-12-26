from django.urls import path
from .views import AuthSyncView

urlpatterns = [
    path('auth/sync', AuthSyncView.as_view(), name='auth-sync'),
]
