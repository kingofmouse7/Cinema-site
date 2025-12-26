from rest_framework import serializers
from .models import User
from rest_framework.validators import ValidationError
import re

class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    password_confirm = serializers.CharField(write_only=True)
    
    class Meta:
        model = User
        fields = [
            'username', 'nickname', 'first_name', 'last_name',
            'patronymic', 'gender', 'email', 'phone', 'password',
            'password_confirm', 'agreed_to_terms'
        ]
        extra_kwargs = {
            'username': {'min_length': 3},
        }
    
    def validate_username(self, value):
        """Проверка логина: только латиница, минимум 3 символа"""
        if not re.match('^[a-zA-Z]+$', value):
            raise ValidationError('Логин должен содержать только латинские буквы')
        if len(value) < 3:
            raise ValidationError('Логин должен быть не менее 3 символов')
        return value
    
    def validate_first_name(self, value):
        """Проверка имени: только кириллица"""
        if not re.match(r'^[а-яА-ЯёЁ\s-]+$', value):
            raise ValidationError('Имя должно содержать только кириллические буквы')
        return value
    
    def validate_last_name(self, value):
        """Проверка фамилии: только кириллица"""
        if not re.match(r'^[а-яА-ЯёЁ\s-]+$', value):
            raise ValidationError('Фамилия должна содержать только кириллические буквы')
        return value
    
    def validate_nickname(self, value):
        """Проверка никнейма: максимум 50 символов"""
        if len(value) > 50:
            raise ValidationError('Никнейм не может превышать 50 символов')
        return value
    
    def validate(self, data):
        """Проверка совпадения паролей"""
        if data['password'] != data['password_confirm']:
            raise ValidationError({'password_confirm': 'Пароли не совпадают'})
        if not data['agreed_to_terms']:
            raise ValidationError({'agreed_to_terms': 'Необходимо согласие на обработку данных'})
        return data
    
    def create(self, validated_data):
        validated_data.pop('password_confirm')
        user = User.objects.create_user(**validated_data)
        return user

class UserPublicSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'nickname', 'avatar', 'user_status']

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            'id', 'username', 'nickname', 'first_name', 
            'last_name', 'patronymic', 'gender', 'email',
            'phone', 'avatar', 'profile_banner', 'bio',
            'user_status'
        ]
        read_only_fields = ['username', 'email', 'user_status']