from rest_framework.routers import DefaultRouter
from .views import PrescriptionViewSet, MedicalRecordViewSet

router = DefaultRouter()
router.register(r'prescriptions', PrescriptionViewSet, basename='prescription')
router.register(r'records', MedicalRecordViewSet, basename='medicalrecord')

urlpatterns = router.urls
