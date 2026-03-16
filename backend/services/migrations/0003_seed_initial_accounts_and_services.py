from django.db import migrations
from django.contrib.auth.hashers import make_password


def seed_accounts_and_services(apps, schema_editor):
    CustomUser = apps.get_model('users', 'CustomUser')
    Service = apps.get_model('services', 'Service')

    admin_email = 'admin.seed@example.com'
    seller_email = 'seller.seed@example.com'

    admin_user, _ = CustomUser.objects.get_or_create(
        email=admin_email,
        defaults={
            'username': 'seed_admin',
            'first_name': 'Seed',
            'last_name': 'Admin',
            'phone_number': '09170000001',
            'location': 'Metro Manila',
            'gender': 'Prefer not to say',
            'role': 'admin',
            'is_staff': True,
            'is_superuser': True,
            'is_active': True,
        },
    )
    admin_user.username = 'seed_admin'
    admin_user.first_name = 'Seed'
    admin_user.last_name = 'Admin'
    admin_user.phone_number = '09170000001'
    admin_user.location = 'Metro Manila'
    admin_user.gender = 'Prefer not to say'
    admin_user.role = 'admin'
    admin_user.is_staff = True
    admin_user.is_superuser = True
    admin_user.is_active = True
    admin_user.password = make_password('AdminSeed123!')
    admin_user.save()

    seller_user, _ = CustomUser.objects.get_or_create(
        email=seller_email,
        defaults={
            'username': 'seed_seller',
            'first_name': 'Seed',
            'last_name': 'Seller',
            'phone_number': '09170000002',
            'location': 'Quezon City',
            'gender': 'Prefer not to say',
            'role': 'seller',
            'merchant_id': 'SEEDSELLER01',
            'is_staff': False,
            'is_superuser': False,
            'is_active': True,
        },
    )
    seller_user.username = 'seed_seller'
    seller_user.first_name = 'Seed'
    seller_user.last_name = 'Seller'
    seller_user.phone_number = '09170000002'
    seller_user.location = 'Quezon City'
    seller_user.gender = 'Prefer not to say'
    seller_user.role = 'seller'
    seller_user.merchant_id = 'SEEDSELLER01'
    seller_user.is_staff = False
    seller_user.is_superuser = False
    seller_user.is_active = True
    seller_user.password = make_password('SellerSeed123!')
    seller_user.save()

    seed_services = [
        {
            'service_name': 'Refrigerator Repair',
            'description': 'Diagnosis and repair for cooling issues, leaks, and compressor faults.',
            'price': '1800.00',
            'duration_of_service': '2 hours',
            'rating': '4.70',
        },
        {
            'service_name': 'Washing Machine Repair',
            'description': 'Fixes for drain failures, spin issues, and electrical troubleshooting.',
            'price': '1500.00',
            'duration_of_service': '1.5 hours',
            'rating': '4.60',
        },
        {
            'service_name': 'Air Conditioner Maintenance',
            'description': 'Cleaning, inspection, and performance tuning for split/window units.',
            'price': '2200.00',
            'duration_of_service': '2.5 hours',
            'rating': '4.80',
        },
    ]

    for item in seed_services:
        Service.objects.update_or_create(
            seller=seller_user,
            service_name=item['service_name'],
            defaults={
                'description': item['description'],
                'price': item['price'],
                'duration_of_service': item['duration_of_service'],
                'rating': item['rating'],
            },
        )


def unseed_accounts_and_services(apps, schema_editor):
    CustomUser = apps.get_model('users', 'CustomUser')
    Service = apps.get_model('services', 'Service')

    seller_email = 'seller.seed@example.com'
    admin_email = 'admin.seed@example.com'

    service_names = [
        'Refrigerator Repair',
        'Washing Machine Repair',
        'Air Conditioner Maintenance',
    ]

    seller = CustomUser.objects.filter(email=seller_email).first()
    if seller:
        Service.objects.filter(seller=seller, service_name__in=service_names).delete()

    CustomUser.objects.filter(email__in=[seller_email, admin_email]).delete()


class Migration(migrations.Migration):

    dependencies = [
        ('users', '0001_initial'),
        ('services', '0002_initial'),
    ]

    operations = [
        migrations.RunPython(seed_accounts_and_services, unseed_accounts_and_services),
    ]
