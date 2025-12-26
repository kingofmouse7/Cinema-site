"""
URL configuration for backend project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.urls import path, include
from django.contrib import admin
from django.conf import settings
from django.conf.urls.static import static
from accounts.simple_dashboard import simple_dashboard

urlpatterns = [
    path('admin/', admin.site.urls),
    path('admin/dashboard/', simple_dashboard, name='admin_dashboard'),
    path('api/auth/', include('accounts.urls')),
    path('api/films/', include('films.urls')),
    path('api/comments/', include('comments.urls')),
]


admin.site.index_title = "Панель управления кинотеатром"
admin.site.site_title = "KINOHALL Admin"
admin.site.site_header = "Администрация кинотеатра KINOHALL"

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)