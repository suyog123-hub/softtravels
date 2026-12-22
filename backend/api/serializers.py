from rest_framework import serializers

from .models import (
    BlogPost,
    Booking,
    ContactMessage,
    Destination,
    FAQ,
    Feature,
    GalleryImage,
    NewsletterSubscriber,
    Stat,
    Testimonial,
    Tour,
)


class DestinationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Destination
        fields = "__all__"


class TourSerializer(serializers.ModelSerializer):
    destination_name = serializers.CharField(source="destination.name", read_only=True, default="")
    destination_slug = serializers.CharField(source="destination.slug", read_only=True, default="")
    destination_country = serializers.CharField(
        source="destination.country", read_only=True, default=""
    )

    class Meta:
        model = Tour
        fields = "__all__"


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = "__all__"


class FeatureSerializer(serializers.ModelSerializer):
    class Meta:
        model = Feature
        fields = "__all__"


class StatSerializer(serializers.ModelSerializer):
    class Meta:
        model = Stat
        fields = "__all__"


class GalleryImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = GalleryImage
        fields = "__all__"


class BlogPostSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogPost
        fields = "__all__"


class FAQSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQ
        fields = "__all__"


class BookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = "__all__"
        read_only_fields = ["created_at"]


class NewsletterSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsletterSubscriber
        fields = ["id", "email", "created_at"]
        read_only_fields = ["created_at"]

    def validate_email(self, value):
        if NewsletterSubscriber.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError("This email is already subscribed.")
        return value


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = "__all__"
        read_only_fields = ["created_at"]
