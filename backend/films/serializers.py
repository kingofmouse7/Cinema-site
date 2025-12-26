from rest_framework import serializers
from .models import Genre, Film, Hall, Session, Order

class GenreSerializer(serializers.ModelSerializer):
    class Meta:
        model = Genre
        fields = ['id', 'name', 'slug']

class FilmSerializer(serializers.ModelSerializer):
    genres = serializers.SlugRelatedField(
        many=True,
        slug_field='name',
        queryset=Genre.objects.all()
    )
    
    class Meta:
        model = Film
        fields = [
            'id', 'title', 'description', 'poster', 
            'release_date', 'duration', 'age_rating',
            'genres', 'trailer_url', 'imdb_rating', 'is_active'
        ]

class HallSerializer(serializers.ModelSerializer):
    class Meta:
        model = Hall
        fields = ['id', 'name', 'capacity']

class SessionSerializer(serializers.ModelSerializer):
    film = FilmSerializer(read_only=True)
    hall = HallSerializer(read_only=True)
    film_id = serializers.PrimaryKeyRelatedField(
        queryset=Film.objects.all(), 
        source='film',
        write_only=True
    )
    hall_id = serializers.PrimaryKeyRelatedField(
        queryset=Hall.objects.all(),
        source='hall',
        write_only=True
    )
    
    class Meta:
        model = Session
        fields = [
            'id', 'film', 'film_id', 'hall', 'hall_id',
            'start_time', 'end_time', 'price'
        ]

class OrderSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = [
            'id', 'user', 'session', 'seats',
            'total_price', 'status', 'created_at'
        ]
        read_only_fields = ['user', 'created_at'] 