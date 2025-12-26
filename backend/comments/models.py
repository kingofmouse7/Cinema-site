from django.db import models
from django.conf import settings
from films.models import Film

class Comment(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, verbose_name='Пользователь', related_name='comments')
    film = models.ForeignKey(Film, on_delete=models.CASCADE, verbose_name='Фильм', related_name='comments')
    text = models.TextField('Текст комментария')
    rating = models.PositiveSmallIntegerField('Оценка (1-10)')
    created_at = models.DateTimeField('Дата создания', auto_now_add=True)
    updated_at = models.DateTimeField('Дата обновления', auto_now=True)
    is_active = models.BooleanField('Активный', default=True)

    class Meta:
        verbose_name = 'Комментарий'
        verbose_name_plural = 'Комментарии'
        ordering = ['-created_at']
        unique_together = ['user', 'film']

    def __str__(self):
        return f'Отзыв от {self.user.nickname} на {self.film.title}'