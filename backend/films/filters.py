from unfold.contrib.filters.admin import DropdownFilter

class RatingRangeFilter(DropdownFilter):
    title = "Рейтинг IMDb"
    parameter_name = 'imdb_rating'
    
    def lookups(self, request, model_admin):
        return (
            ('high', 'Высокий (7.0+)'),
            ('medium', 'Средний (5.0-7.0)'),
            ('low', 'Низкий (до 5.0)'),
        )
    
    def queryset(self, request, queryset):
        value = self.value()
        if value == 'high':
            return queryset.filter(imdb_rating__gte=7.0)
        elif value == 'medium':
            return queryset.filter(imdb_rating__gte=5.0, imdb_rating__lt=7.0)
        elif value == 'low':
            return queryset.filter(imdb_rating__lt=5.0)
        return queryset