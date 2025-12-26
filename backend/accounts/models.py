from django.contrib.auth.models import AbstractUser
from django.db import models
from phonenumber_field.modelfields import PhoneNumberField

class User(AbstractUser):
    USER_STATUS_CHOICES = [
        ('standard', 'Стандарт'),
        ('blocked', 'Заблокирован'),
        ('junior_admin', 'Младший администратор'),
        ('senior_admin', 'Старший администратор'),
    ]

    GENDER_CHOICES = [
        ('male', 'Мужской'),
        ('female', 'Женский'),
        ('not_specified', 'Не указан'),
    ]

    username = models.CharField('Логин', max_length=150, unique=True)
    nickname = models.CharField('Никнейм', max_length=50)
    first_name = models.CharField('Имя', max_length=150)
    last_name = models.CharField('Фамилия', max_length=150)
    patronymic = models.CharField('Отчество', max_length=150, blank=True)
    gender = models.CharField('Пол', max_length=20, choices=GENDER_CHOICES)
    email = models.EmailField('Электронная почта', unique=True)
    phone = PhoneNumberField('Номер телефона', region='RU', unique=True)
    avatar = models.ImageField('Аватар', upload_to='avatars/', blank=True, null=True)
    profile_banner = models.ImageField('Баннер профиля', upload_to='banners/', blank=True, null=True)
    bio = models.TextField('О себе', max_length=500, blank=True)
    user_status = models.CharField('Статус', max_length=20, choices=USER_STATUS_CHOICES, default='standard')
    agreed_to_terms = models.BooleanField('Согласие на обработку данных', default=False)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username', 'nickname', 'first_name', 'last_name', 'phone']

    class Meta:
        verbose_name = 'Пользователь'
        verbose_name_plural = 'Пользователи'
        ordering = ['-date_joined']

    def __str__(self):
        return f'{self.nickname} ({self.email})'