from django.contrib import admin
from .models import Genre, Film, Hall, Session, Order

admin.site.register(Genre)
admin.site.register(Film)
admin.site.register(Hall)
admin.site.register(Session)
admin.site.register(Order)