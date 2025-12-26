from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    GenreViewSet, FilmViewSet, 
    HallViewSet, SessionViewSet, OrderViewSet
)

router = DefaultRouter()
router.register(r'genres', GenreViewSet)
router.register(r'', FilmViewSet, basename='film')
router.register(r'halls', HallViewSet)
router.register(r'sessions', SessionViewSet)
router.register(r'orders', OrderViewSet, basename='order')

urlpatterns = [
    path('', include(router.urls)),
]