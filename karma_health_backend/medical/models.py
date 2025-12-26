from django.db import models
from django.conf import settings

class Prescription(models.Model):
    doctor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name='prescriptions_written')
    patient = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='prescriptions_received')
    date = models.DateField(auto_now_add=True)
    diagnosis = models.CharField(max_length=255)
    medicines = models.JSONField(help_text="List of medicines: [{name, dosage, frequency}]")
    notes = models.TextField(blank=True, null=True)
    
    def __str__(self):
        return f"Rx {self.id} for {self.patient.username} by {self.doctor.username}"

class MedicalRecord(models.Model):
    patient = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='medical_records')
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    file_url = models.URLField(blank=True, null=True, help_text="Link to S3/Firebase Storage")
    date = models.DateField(auto_now_add=True)
    type = models.CharField(max_length=50, choices=[('LAB', 'Lab Report'), ('PRESCRIPTION', 'Prescription'), ('OTHER', 'Other')], default='OTHER')

    def __str__(self):
        return f"{self.title} - {self.patient.username}"
