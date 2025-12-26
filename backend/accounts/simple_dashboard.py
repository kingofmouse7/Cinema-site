from django.contrib.admin.views.decorators import staff_member_required
from django.shortcuts import render
from django.utils import timezone
from django.db.models import Count, Sum
from django.contrib.auth import get_user_model
from films.models import Film, Session, Order
from comments.models import Comment

User = get_user_model()

@staff_member_required
def simple_dashboard(request):
    """Простая страница статистики"""

    total_users = User.objects.count()
    new_users_today = User.objects.filter(
        date_joined__date=timezone.now().date()
    ).count()

    total_films = Film.objects.count()
    active_films = Film.objects.filter(is_active=True).count()

    today_sessions = Session.objects.filter(
        start_time__date=timezone.now().date()
    ).count()

    total_orders = Order.objects.count()
    today_orders = Order.objects.filter(
        created_at__date=timezone.now().date()
    ).count()
    revenue_today = Order.objects.filter(
        created_at__date=timezone.now().date(),
        status='paid'
    ).aggregate(Sum('total_price'))['total_price__sum'] or 0
    
    context = {
        'total_users': total_users,
        'new_users_today': new_users_today,
        'total_films': total_films,
        'active_films': active_films,
        'today_sessions': today_sessions,
        'total_orders': total_orders,
        'today_orders': today_orders,
        'revenue_today': revenue_today,
    }
    
    return render(request, 'admin/simple_dashboard.html', context)