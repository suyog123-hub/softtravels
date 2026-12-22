from rest_framework.routers import DefaultRouter

from .views import (
    BlogPostViewSet,
    BookingViewSet,
    ContactViewSet,
    DestinationViewSet,
    FAQViewSet,
    FeatureViewSet,
    GalleryViewSet,
    NewsletterViewSet,
    StatViewSet,
    TestimonialViewSet,
    TourViewSet,
)

router = DefaultRouter()
router.register("destinations", DestinationViewSet, basename="destination")
router.register("tours", TourViewSet, basename="tour")
router.register("testimonials", TestimonialViewSet, basename="testimonial")
router.register("features", FeatureViewSet, basename="feature")
router.register("stats", StatViewSet, basename="stat")
router.register("gallery", GalleryViewSet, basename="gallery")
router.register("blog", BlogPostViewSet, basename="blogpost")
router.register("faqs", FAQViewSet, basename="faq")
router.register("bookings", BookingViewSet, basename="booking")
router.register("newsletter", NewsletterViewSet, basename="newsletter")
router.register("contact", ContactViewSet, basename="contact")

urlpatterns = router.urls
