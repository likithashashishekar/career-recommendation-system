from django.urls import path
from . import views

urlpatterns = [
    path('health/', views.health_check, name='health-check'),
    path('recommendations/', views.get_recommendations, name='get-recommendations'),
    path('careers/', views.get_all_careers, name='get-all-careers'),
]