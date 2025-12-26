from django.contrib import admin
from unfold.admin import ModelAdmin
from unfold.decorators import display
from django.utils.html import mark_safe
from .models import Comment


@admin.register(Comment)
class CommentAdmin(ModelAdmin):
    list_display = [
        'user_nickname', 'film_title', 'rating_stars', 
        'text_preview', 'created_at', 'is_active_display'
    ]
    list_filter = ['rating', 'created_at', 'is_active', 'film']
    search_fields = ['text', 'user__nickname', 'film__title']
    readonly_fields = ['created_at', 'updated_at']
    list_editable = []
    
    fieldsets = (
        ('Основная информация', {
            'fields': ('user', 'film', 'rating')
        }),
        ('Текст комментария', {
            'fields': ('text',)
        }),
        ('Статус', {
            'fields': ('is_active',)
        }),
        ('Даты', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    @display(description="Пользователь")
    def user_nickname(self, obj):
        return obj.user.nickname if obj.user and hasattr(obj.user, 'nickname') else "-"
    
    @display(description="Фильм")
    def film_title(self, obj):
        return obj.film.title if obj.film else "-"
    
    @display(description="Оценка")
    def rating_stars(self, obj):
        if obj.rating and 1 <= obj.rating <= 10:
            stars = "★" * obj.rating + "☆" * (10 - obj.rating)
            color = "gold" if obj.rating >= 8 else "orange" if obj.rating >= 5 else "lightgray"
            return mark_safe(
                f'<span style="color: {color}; font-size: 16px;"><b>{obj.rating}</b> {stars}</span>'
            )
        return "-"
    
    @display(description="Текст")
    def text_preview(self, obj):
        if obj.text and len(obj.text) > 50:
            return f"{obj.text[:50]}..."
        return obj.text or "-"
    
    @display(description="Активен")
    def is_active_display(self, obj):
        if obj.is_active:
            return mark_safe('<span style="color: green; font-size: 18px;">✓</span>')
        else:
            return mark_safe('<span style="color: red; font-size: 18px;">✗</span>')
    
    actions = ['activate_comments', 'deactivate_comments']
    
    @admin.action(description="Активировать выбранные комментарии")
    def activate_comments(self, request, queryset):
        updated = queryset.update(is_active=True)
        self.message_user(request, f"{updated} комментариев активировано")
    
    @admin.action(description="Деактивировать выбранные комментарии")
    def deactivate_comments(self, request, queryset):
        updated = queryset.update(is_active=False)
        self.message_user(request, f"{updated} комментариев деактивировано")