from rest_framework import serializers
from .models import Comment
from accounts.serializers import UserPublicSerializer

class CommentSerializer(serializers.ModelSerializer):
    user = UserPublicSerializer(read_only=True)
    
    class Meta:
        model = Comment
        fields = [
            'id', 'user', 'film', 'text', 
            'rating', 'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'created_at', 'updated_at']