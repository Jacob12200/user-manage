from rest_framework import serializers
from .models import UserProfile

class UserProfileSerializer(serializers.ModelSerializer):
    # Uses the manager_name @property defined in the UserProfile model
    manager = serializers.ReadOnlyField(source='manager_name')

    class Meta:
        model = UserProfile
        fields = ['id', 'user_id', 'name', 'title', 'email', 'manager']