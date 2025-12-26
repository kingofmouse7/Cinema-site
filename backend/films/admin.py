from django.contrib import admin
from unfold.admin import ModelAdmin, TabularInline
from unfold.contrib.forms.widgets import WysiwygWidget
from unfold.decorators import display
from django.utils.html import format_html
from django.utils import timezone
from .models import Genre, Film, Hall, Session, Order


@admin.register(Genre)
class GenreAdmin(ModelAdmin):
    list_display = ['name', 'slug'] 
    search_fields = ['name']
    prepopulated_fields = {'slug': ('name',)}

class SessionInline(TabularInline):
    model = Session
    extra = 1
    fields = ['hall', 'start_time', 'end_time', 'price']
    readonly_fields = ['end_time']


@admin.register(Film)
class FilmAdmin(ModelAdmin):
    list_display = [
        'title', 'release_date', 'age_rating', 'is_active'  
    ]
    list_filter = ['genres', 'age_rating', 'is_active', 'release_date']
    search_fields = ['title', 'description']
    filter_horizontal = ['genres']
    inlines = [SessionInline]
    
    fieldsets = (
        ('Основная информация', {
            'fields': ('title', 'description', 'poster')  
        }),
        ('Детали', {
            'fields': (
                ('release_date', 'duration', 'age_rating'),
                'genres', 'trailer_url', 'imdb_rating'
            )
        }),
        ('Статус', {
            'fields': ('is_active',)
        }),
    )
    
    formfield_overrides = {
        'description': {'widget': WysiwygWidget},
    }

@admin.register(Hall)
class HallAdmin(ModelAdmin):
    list_display = ['name', 'capacity'] 
    list_filter = ['capacity']

@admin.register(Session)
class SessionAdmin(ModelAdmin):
    list_display = ['film', 'hall', 'start_time', 'price'] 
    
    list_filter = ['hall', 'start_time', 'film']
    search_fields = ['film__title', 'hall__name']
    date_hierarchy = 'start_time'
    
    fieldsets = (
        ('Основная информация', {
            'fields': ('film', 'hall', 'start_time')
        }),
        ('Время и цена', {
            'fields': ('end_time', 'price')
        }),
    )
    
    def save_model(self, request, obj, form, change):
        if not obj.end_time and obj.start_time and obj.film:
            from datetime import timedelta
            obj.end_time = obj.start_time + timedelta(
                minutes=obj.film.duration + 15
            )
        super().save_model(request, obj, form, change)

@admin.register(Order)
class OrderAdmin(ModelAdmin):
    list_display = ['id', 'user', 'session', 'total_price', 'status', 'created_at']
    
    list_filter = ['status', 'created_at', 'session__film']
    search_fields = ['user__nickname', 'user__email', 'session__film__title']
    readonly_fields = ['created_at'] 
    date_hierarchy = 'created_at'
    
    fieldsets = (
        ('Информация о заказе', {
            'fields': ('user', 'session', 'seats', 'total_price')
        }),
        ('Статус', {
            'fields': ('status', 'qr_code') 
        }),
        ('Дата создания', {
            'fields': ('created_at',),
            'classes': ('collapse',)
        }),
    )
    
    actions = ['mark_as_paid', 'mark_as_cancelled']
    
    @admin.action(description="Отметить как оплаченные")
    def mark_as_paid(self, request, queryset):
        queryset.update(status='paid')
    
    @admin.action(description="Отменить заказы")
    def mark_as_cancelled(self, request, queryset):
        queryset.update(status='cancelled')