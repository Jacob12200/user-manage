from rest_framework import viewsets
from .models import UserProfile
from .serializers import UserProfileSerializer

class UserProfileViewSet(viewsets.ReadOnlyModelViewSet):
    # Orders by user_id to maintain the list structure shown in the image
    queryset = UserProfile.objects.all().order_by('user_id') 
    serializer_class = UserProfileSerializer
