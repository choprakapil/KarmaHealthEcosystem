import firebase_admin
from firebase_admin import auth as firebase_auth
from rest_framework import authentication
from rest_framework import exceptions
from django.conf import settings
from .models import User

# Initialize Firebase App (Ensure creds are set in settings or env in production)
# In local dev we might skip actual init if we are only using Mock Mode, 
# but for hybrid ideally we have it.
try:
    if not firebase_admin._apps:
        firebase_admin.initialize_app()
except ValueError:
    pass

class HybridAuthentication(authentication.BaseAuthentication):
    def authenticate(self, request):
        auth_header = request.headers.get('Authorization')
        if not auth_header:
            return None

        # Developer Mock Mode
        if auth_header.startswith('DEV_TOKEN_'):
            return self._handle_dev_mode(auth_header)

        # Firebase Handshake
        if auth_header.startswith('Bearer '):
            token = auth_header.split(' ')[1]
            return self._handle_firebase_auth(token)

        return None

    def _handle_dev_mode(self, header_value):
        role_map = {
            'DEV_TOKEN_FITNESS': User.Roles.FITNESS_USER,
            'DEV_TOKEN_PATIENT': User.Roles.PATIENT,
            'DEV_TOKEN_DOCTOR': User.Roles.DOCTOR,
            'DEV_TOKEN_ADMIN': User.Roles.ADMIN,
        }
        
        role = role_map.get(header_value)
        if not role:
            return None # Or raise AuthenticationFailed

        # Create or fetch a dummy user for this role
        username = f"dev_{role.lower()}"
        user, created = User.objects.get_or_create(username=username)
        if created:
            user.role = role
            user.email = f"{username}@example.com"
            user.save()
            # Create profiles if needed
            if role == User.Roles.PATIENT:
                from .models import PatientProfile
                PatientProfile.objects.get_or_create(user=user)
            elif role == User.Roles.DOCTOR:
                from .models import DoctorProfile
                DoctorProfile.objects.get_or_create(user=user, defaults={'license_number': 'TEMP123', 'specialization': 'General'})
        
        return (user, None)

    def _handle_firebase_auth(self, token):
        try:
            decoded_token = firebase_auth.verify_id_token(token)
            uid = decoded_token['uid']
            email = decoded_token.get('email')
        except Exception as e:
            raise exceptions.AuthenticationFailed(f"Invalid Firebase Token: {e}")

        try:
            user = User.objects.get(firebase_uid=uid)
        except User.DoesNotExist:
            # Create user on the fly? The prompt says "Looks up user... If not found -> create user"
            # But normally we might expect registration. Prompt 2 says "If not found -> create user"
            user = User.objects.create_user(
                username=uid[:16], # truncated uid as username
                firebase_uid=uid,
                email=email or "",
                role=User.Roles.FITNESS_USER # Default role
            )
        
        return (user, None)
