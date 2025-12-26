from django.db import models
from django.conf import settings

class Genre(models.Model):
    name = models.CharField('Название жанра', max_length=100, unique=True)
    slug = models.SlugField('Слаг', max_length=100, unique=True)

    class Meta:
        verbose_name = 'Жанр'
        verbose_name_plural = 'Жанры'
        ordering = ['name']

    def __str__(self):
        return self.name


class Film(models.Model):
    title = models.CharField('Название фильма', max_length=200)
    description = models.TextField('Описание')
    poster = models.ImageField('Постер', upload_to='films/posters/')
    release_date = models.DateField('Дата выхода')
    duration = models.PositiveIntegerField('Продолжительность (мин)')
    age_rating = models.CharField('Возрастной рейтинг', max_length=10)
    genres = models.ManyToManyField(Genre, verbose_name='Жанры', related_name='films')
    trailer_url = models.URLField('Ссылка на трейлер', blank=True)
    imdb_rating = models.FloatField('Рейтинг IMDb', null=True, blank=True)
    is_active = models.BooleanField('В прокате', default=True)

    class Meta:
        verbose_name = 'Фильм'
        verbose_name_plural = 'Фильмы'
        ordering = ['-release_date']

    def __str__(self):
        return self.title


class Hall(models.Model):
    name = models.CharField('Название зала', max_length=50)
    capacity = models.PositiveIntegerField('Вместимость')

    class Meta:
        verbose_name = 'Зал'
        verbose_name_plural = 'Залы'
        ordering = ['name']

    def __str__(self):
        return self.name


class Session(models.Model):
    film = models.ForeignKey(Film, on_delete=models.CASCADE, verbose_name='Фильм', related_name='sessions')
    hall = models.ForeignKey(Hall, on_delete=models.CASCADE, verbose_name='Зал', related_name='sessions')
    start_time = models.DateTimeField('Время начала')
    end_time = models.DateTimeField('Время окончания', blank=True, null=True)
    price = models.DecimalField('Цена', max_digits=8, decimal_places=2)

    class Meta:
        verbose_name = 'Сеанс'
        verbose_name_plural = 'Сеансы'
        ordering = ['start_time']

    def __str__(self):
        return f'{self.film.title} - {self.start_time.strftime("%d.%m.%Y %H:%M")}'


class Order(models.Model):
    ORDER_STATUS_CHOICES = [
        ('booked', 'Забронирован'),
        ('paid', 'Оплачен'),
        ('cancelled', 'Отменен'),
        ('used', 'Использован'),
    ]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, 
                             verbose_name='Пользователь', related_name='orders')
    session = models.ForeignKey(Session, on_delete=models.CASCADE, 
                               verbose_name='Сеанс', related_name='orders')
    seats = models.JSONField('Места', default=list)
    total_price = models.DecimalField('Общая стоимость', max_digits=10, decimal_places=2)
    status = models.CharField('Статус', max_length=20, choices=ORDER_STATUS_CHOICES, default='booked')
    created_at = models.DateTimeField('Дата создания', auto_now_add=True)
    qr_code = models.ImageField('QR-код', upload_to='orders/qr_codes/', blank=True, null=True)

    class Meta:
        verbose_name = 'Заказ'
        verbose_name_plural = 'Заказы'
        ordering = ['-created_at']

    def __str__(self):
        return f'Заказ №{self.id} - {self.user.nickname}'