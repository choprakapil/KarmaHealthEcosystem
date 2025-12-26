from rest_framework import views, response, permissions
from .authentication import HybridAuthentication
from .serializers import UserSerializer

class AuthSyncView(views.APIView):
    authentication_classes = [HybridAuthentication]
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        """
        Syncs the user from Firebase/Dev Token.
        The HybridAuthentication class handles the logic of verifying the token
        and creating/retrieving the user.
        This view simply returns the user's profile and role.
        """
        serializer = UserSerializer(request.user)
        return response.Response(serializer.data)
