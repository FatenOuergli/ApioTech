from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, Visitor, CustomerRequest, Customer


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ('email', 'username', 'is_staff', 'is_active')
    list_filter = ('is_staff', 'is_superuser', 'is_active')
    fieldsets = (
        (None, {'fields': ('email', 'password')}),
        ('Personal info', {'fields': ('username',)}),
        ('Permissions', {'fields': ('is_active', 'is_staff', 'is_superuser')}),
    )
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('email', 'username', 'password1', 'password2'),
        }),
    )
    search_fields = ('email', 'username')
    ordering = ('email',)
    filter_horizontal = ()


@admin.register(Visitor)
class VisitorAdmin(admin.ModelAdmin):
    list_display = ('user', 'full_name', 'phone_number')
    search_fields = ('full_name', 'user__email')


@admin.register(CustomerRequest)
class CustomerRequestAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'email', 'phone', 'approved', 'created_at')
    list_editable = ('approved',)
    actions = ['approve_requests']

    def approve_requests(self, request, queryset):
        for req in queryset:
            user, created = User.objects.get_or_create(
                email=req.email,
                defaults={'username': req.email.split('@')[0]}
            )

            if created:
                raw_password = User.objects.make_random_password()
                user.set_password(raw_password)
                user.save()

            Visitor.objects.get_or_create(
                user=user,
                defaults={'full_name': req.full_name, 'phone_number': req.phone}
            )

            req.approved = True
            req.save()
        self.message_user(request, "Selected requests have been approved.")
    approve_requests.short_description = "Approve selected customer requests"


@admin.register(Customer)
class CustomerAdmin(admin.ModelAdmin):
    list_display = ('user', 'company', 'joined_at')
    search_fields = ('user__email', 'company')