from django.contrib import admin
from .models import Location

@admin.register(Location)
class LocationAdmin(admin.ModelAdmin):
    list_display = ('device_id', 'latitude', 'longitude', 'timestamp')
    list_filter = ('device_id',)
    search_fields = ('device_id',)
    ordering = ('-timestamp',)
