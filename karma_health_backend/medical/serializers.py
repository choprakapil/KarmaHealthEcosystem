from rest_framework import serializers
from .models import Prescription, MedicalRecord
from users.serializers import UserSerializer

class PrescriptionSerializer(serializers.ModelSerializer):
    doctor_name = serializers.CharField(source='doctor.username', read_only=True)
    patient_name = serializers.CharField(source='patient.username', read_only=True)

    class Meta:
        model = Prescription
        fields = ['id', 'doctor', 'doctor_name', 'patient', 'patient_name', 'date', 'diagnosis', 'medicines', 'notes']
        read_only_fields = ['date']

class MedicalRecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = MedicalRecord
        fields = '__all__'
