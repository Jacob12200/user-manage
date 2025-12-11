from django.contrib import admin
from .models import UserProfile

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ('name', 'user_id', 'title', 'manager_name', 'email')
    search_fields = ('name', 'user_id', 'email')
    list_filter = ('title',)
    # raw_id_fields is essential for self-referential foreign keys
    raw_id_fields = ('manager',) 

    def manager_name(self, obj):
        return obj.manager_name
    manager_name.short_description = 'Manager'
