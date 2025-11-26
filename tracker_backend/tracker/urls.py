from django.urls import path
from . import views

urlpatterns = [
    path('track/', views.track_location, name='track'),
    path('latest/<str:device_id>/', views.get_latest_location, name='latest'),
    path('location/', views.location_list_create, name='location_list_create'),
]
