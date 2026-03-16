from rest_framework import serializers
from .models import Service


class ServiceSerializer(serializers.ModelSerializer):
    seller_name = serializers.SerializerMethodField()
    seller_merchant_id = serializers.CharField(source='seller.merchant_id', read_only=True)

    class Meta:
        model = Service
        fields = ['id', 'seller', 'seller_name', 'service_name', 'description',
                  'price', 'duration_of_service', 'sample_image', 'rating', 'created_at', 'seller_merchant_id']
        read_only_fields = ['seller', 'rating', 'created_at']

    def get_seller_name(self, obj):
        return f"{obj.seller.first_name} {obj.seller.last_name}".strip() or obj.seller.username

    def to_representation(self, instance):
        rep = super().to_representation(instance)
        request = self.context.get('request')
        if rep['sample_image'] and request:
            rep['sample_image'] = request.build_absolute_uri(instance.sample_image.url)
        elif rep['sample_image'] and not request:
            rep['sample_image'] = f"http://localhost:8000{instance.sample_image.url}"
        return rep
