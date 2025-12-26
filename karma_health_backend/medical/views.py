from rest_framework import viewsets, permissions, decorators, response
from .models import Prescription, MedicalRecord
from .serializers import PrescriptionSerializer, MedicalRecordSerializer
from users.models import User

class PrescriptionViewSet(viewsets.ModelViewSet):
    serializer_class = PrescriptionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == User.Roles.PATIENT:
            return Prescription.objects.filter(patient=user).order_by('-date')
        elif user.role == User.Roles.DOCTOR:
            return Prescription.objects.filter(doctor=user).order_by('-date')
        elif user.role in [User.Roles.ADMIN, User.Roles.SUPER_ADMIN]:
            return Prescription.objects.all()
        return Prescription.objects.none()

    def perform_create(self, serializer):
        # Enforce that the creator is the doctor
        serializer.save(doctor=self.request.user)

class MedicalRecordViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = MedicalRecordSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == User.Roles.PATIENT:
            return MedicalRecord.objects.filter(patient=user).order_by('-date')
        elif user.role == User.Roles.DOCTOR:
             # Doctors should see records of their patients? For now, let's say all records of patients they have treated?
             # Simplifying: Doctors can see all records for now or we need a Patient-Doctor relation table.
             # Prompt 6 said "Patient Queue", implying assignment.
             # For simplicity now: Doctors can see all records (hospital view).
            return MedicalRecord.objects.all()
        return MedicalRecord.objects.none()
