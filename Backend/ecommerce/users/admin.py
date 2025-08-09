from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.utils.html import format_html
from .models import User, Address

class CustomUserAdmin(UserAdmin):
    list_display = ('username', 'email', 'first_name', 'last_name', 'user_type', 'is_staff', 'email_verified')
    list_filter = ('user_type', 'is_staff', 'is_superuser', 'email_verified')
    search_fields = ('username', 'email', 'first_name', 'last_name')
    ordering = ('-date_joined',)
    readonly_fields = ('created_at', 'updated_at', 'last_login', 'date_joined', 'profile_picture_preview')
    
    fieldsets = (
        (None, {'fields': ('username', 'password')}),
        ('Personal Info', {'fields': ('first_name', 'last_name', 'email', 'phone_number', 'date_of_birth', 'profile_picture', 'profile_picture_preview')}),
        ('Permissions', {'fields': ('user_type', 'is_active', 'is_staff', 'is_superuser', 'email_verified', 'groups', 'user_permissions')}),
        ('Important dates', {'fields': ('last_login', 'date_joined', 'created_at', 'updated_at')}),
    )
    
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('username', 'email', 'password1', 'password2', 'user_type'),
        }),
    )
    
    def profile_picture_preview(self, obj):
        if obj.profile_picture:
            return format_html('<img src="{}" width="100" />', obj.profile_picture.url)
        return "-"
    profile_picture_preview.short_description = 'Profile Picture Preview'

class AddressAdmin(admin.ModelAdmin):
    list_display = ('user', 'street_address', 'city', 'state', 'country', 'is_default')
    list_filter = ('country', 'is_default')
    search_fields = ('user__username', 'street_address', 'city', 'state', 'zip_code')
    readonly_fields = ('created_at', 'updated_at')

# Register models
admin.site.register(User, CustomUserAdmin)
admin.site.register(Address, AddressAdmin)