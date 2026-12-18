"""
URL configuration for PassDrive project.
"""

from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse


def health_check(request):
    return JsonResponse({
        "status": "healthy",
        "service": "PassDrive API",
        "message": "Backend is running successfully."
    })


urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/health/', health_check, name='health-check'),
    path('api/v1/auth/', include('authentication.urls')),
    path('api/v1/', include('bookings.urls')),
]
