from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    # Directs all API requests to the users app
    path('api/', include('users.urls')), 
]