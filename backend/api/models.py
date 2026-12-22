from django.db import models


class Destination(models.Model):
    slug = models.SlugField(unique=True)
    name = models.CharField(max_length=120)
    country = models.CharField(max_length=120)
    tagline = models.CharField(max_length=200, blank=True)
    description = models.TextField(blank=True)
    image = models.CharField(max_length=255)
    category = models.CharField(max_length=60, blank=True)
    tag = models.CharField(max_length=60, blank=True)
    badge = models.CharField(max_length=60, blank=True)
    badge_style = models.CharField(max_length=30, blank=True)
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=0)
    reviews_count = models.PositiveIntegerField(default=0)
    tours_count = models.PositiveIntegerField(default=0)
    starting_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.name


class Tour(models.Model):
    BADGE_TYPES = [
        ("accent", "Accent"),
        ("limited", "Limited"),
        ("new", "New"),
        ("cultural", "Cultural"),
        ("adventure", "Adventure"),
    ]

    slug = models.SlugField(unique=True)
    title = models.CharField(max_length=160)
    destination = models.ForeignKey(
        Destination, null=True, blank=True, on_delete=models.SET_NULL, related_name="tours"
    )
    summary = models.TextField(blank=True)
    description = models.TextField(blank=True)
    image = models.CharField(max_length=255)
    badge = models.CharField(max_length=60, blank=True)
    badge_type = models.CharField(max_length=30, choices=BADGE_TYPES, blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    duration_days = models.PositiveIntegerField(default=1)
    group_size = models.PositiveIntegerField(default=10)
    highlights = models.JSONField(default=list, blank=True)
    includes = models.JSONField(default=list, blank=True)
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=0)
    reviews_count = models.PositiveIntegerField(default=0)
    featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.title


class Testimonial(models.Model):
    name = models.CharField(max_length=120)
    role = models.CharField(max_length=120, blank=True)
    heading = models.CharField(max_length=200, blank=True)
    message = models.TextField()
    message_second = models.TextField(blank=True)
    image = models.CharField(max_length=255)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.name


class Feature(models.Model):
    title = models.CharField(max_length=120)
    description = models.TextField()
    icon = models.CharField(max_length=60)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.title


class Stat(models.Model):
    value = models.PositiveIntegerField()
    label = models.CharField(max_length=120)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.value} {self.label}"


class GalleryImage(models.Model):
    image = models.CharField(max_length=255)
    title = models.CharField(max_length=160, blank=True)
    category = models.CharField(max_length=60, default="travel")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.title or self.image


class BlogPost(models.Model):
    slug = models.SlugField(unique=True)
    title = models.CharField(max_length=200)
    excerpt = models.TextField(blank=True)
    content = models.TextField(blank=True)
    image = models.CharField(max_length=255)
    author = models.CharField(max_length=120, default="Admin")
    author_image = models.CharField(max_length=255, blank=True)
    published_date = models.DateField()
    category = models.CharField(max_length=80, default="Travel")
    comments_count = models.PositiveIntegerField(default=0)
    featured = models.BooleanField(default=False)

    class Meta:
        ordering = ["-published_date", "-id"]

    def __str__(self):
        return self.title


class FAQ(models.Model):
    question = models.CharField(max_length=255)
    answer = models.TextField()
    category = models.CharField(max_length=60, default="General Inquiries")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.question


class Booking(models.Model):
    tour = models.ForeignKey(Tour, null=True, blank=True, on_delete=models.SET_NULL)
    full_name = models.CharField(max_length=120, blank=True)
    email = models.EmailField(blank=True)
    phone = models.CharField(max_length=40, blank=True)
    destination = models.CharField(max_length=120, blank=True)
    departure_date = models.DateField(null=True, blank=True)
    return_date = models.DateField(null=True, blank=True)
    adults = models.PositiveIntegerField(default=1)
    children = models.PositiveIntegerField(default=0)
    tour_type = models.CharField(max_length=60, blank=True)
    message = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.full_name} - {self.tour or 'Custom trip'}"


class NewsletterSubscriber(models.Model):
    email = models.EmailField(unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.email


class ContactMessage(models.Model):
    name = models.CharField(max_length=120)
    email = models.EmailField()
    subject = models.CharField(max_length=200, blank=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name}: {self.subject or self.message[:40]}"
