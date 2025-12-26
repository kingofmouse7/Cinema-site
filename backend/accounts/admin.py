from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from unfold.admin import ModelAdmin
from unfold.contrib.forms.widgets import WysiwygWidget
from unfold.decorators import display
from django.utils.html import format_html
from .models import User

@admin.register(User)
class CustomUserAdmin(ModelAdmin):
    list_display = ['email', 'nickname', 'first_name', 'last_name', 'user_status', 'is_active']
    
    list_filter = ['user_status', 'gender', 'is_active']
    search_fields = ['email', 'nickname', 'first_name', 'last_name', 'phone']
    ordering = ['-date_joined']
    
    fieldsets = (
        ('Основная информация', {
            'fields': ('email', 'username', 'nickname', 'password')
        }),
        ('Персональные данные', {
            'fields': (
                ('first_name', 'last_name', 'patronymic'),
                'gender', 'phone', 'bio'
            )
        }),
        ('Изображения', {
            'fields': ('avatar', 'profile_banner'),
            'classes': ('collapse',)
        }),
        ('Статусы и разрешения', {
            'fields': (
                'user_status', 'is_active', 'is_staff', 'is_superuser',
                'groups', 'user_permissions'
            )
        }),
        ('Важные даты', {
            'fields': ('last_login', 'date_joined'),
            'classes': ('collapse',)
        }),
    )
    
    readonly_fields = ['last_login', 'date_joined']
    
    formfield_overrides = {
        'bio': {'widget': WysiwygWidget},
    }

    actions = ['make_standard', 'make_blocked', 'make_junior_admin']
    
    @admin.action(description="Сделать Стандартными")
    def make_standard(self, request, queryset):
        queryset.update(user_status='standard')
    
    @admin.action(description="Заблокировать")
    def make_blocked(self, request, queryset):
        queryset.update(user_status='blocked', is_active=False)
    
    @admin.action(description="Сделать Младшим администратором")
    def make_junior_admin(self, request, queryset):
        queryset.update(user_status='junior_admin', is_staff=True)