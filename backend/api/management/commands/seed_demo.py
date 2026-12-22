"""Seed the database with the demo content extracted from the Tour template."""
import json
import re
from datetime import date
from pathlib import Path

from django.core.management.base import BaseCommand
from django.utils.text import slugify

from api.models import (
    BlogPost,
    Destination,
    FAQ,
    Feature,
    GalleryImage,
    Stat,
    Testimonial,
    Tour,
)

SEED_FILE = Path(__file__).resolve().parents[2] / "seed_data.json"

MONTHS = {
    "jan": 1, "feb": 2, "mar": 3, "apr": 4, "may": 5, "jun": 6,
    "jul": 7, "aug": 8, "sep": 9, "oct": 10, "nov": 11, "dec": 12,
}


def parse_date(value, fallback=date(2022, 4, 14)):
    m = re.search(r"([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2})[a-z]{0,2},?\s+(\d{4})", value or "")
    if not m:
        return fallback
    return date(int(m.group(3)), MONTHS.get(m.group(1).lower(), 4), int(m.group(2)))


class Command(BaseCommand):
    help = "Load demo tour content into the database"

    def handle(self, *args, **options):
        data = json.loads(SEED_FILE.read_text(encoding="utf-8"))

        Stat.objects.all().delete()
        for i, item in enumerate(data["stats"]):
            Stat.objects.create(value=item["value"], label=item["label"], order=i)

        Feature.objects.all().delete()
        for i, item in enumerate(data["features"]):
            Feature.objects.create(
                title=item["title"], description=item["description"], icon=item["icon"], order=i
            )

        Testimonial.objects.all().delete()
        slider_by_name = {t["name"]: t for t in data.get("slider_testimonials", [])}
        for item in data["testimonials"]:
            slider_version = slider_by_name.get(item["name"])
            if slider_version:
                item["heading"] = slider_version.get("heading", "")
                item["message_second"] = slider_version.get("message_second", "")
                item["message"] = slider_version.get("message") or item["message"]
        merged, seen = [], set()
        for item in (
            data["testimonials"]
            + data.get("slider_testimonials", [])
            + data.get("masonry_testimonials", [])
        ):
            if not item["name"] or item["name"] in seen:
                continue
            seen.add(item["name"])
            merged.append(item)
        for i, item in enumerate(merged):
            Testimonial.objects.create(
                name=item["name"],
                role=item["role"] or "Traveler",
                heading=item.get("heading", ""),
                message=item["message"],
                message_second=item.get("message_second", ""),
                image=item["image"],
                order=i,
            )

        Destination.objects.all().delete()
        order = 0
        used_slugs = set()

        def unique_slug(base):
            slug = base
            suffix = 2
            while slug in used_slugs:
                slug = f"{base}-{suffix}"
                suffix += 1
            used_slugs.add(slug)
            return slug

        for item in data["home_destinations"]:
            Destination.objects.create(
                slug=unique_slug(slugify(item["name"])),
                name=item["name"],
                country=item["country"],
                tagline=item.get("tagline", ""),
                description=item.get("description", ""),
                image=item["image"],
                tag=item.get("tag", ""),
                badge=item.get("badge", ""),
                badge_style=item.get("badge_style", ""),
                rating=item.get("rating", 0),
                reviews_count=item.get("reviews_count", 0),
                tours_count=item.get("tours_count", 0),
                starting_price=item.get("starting_price", 0),
                featured=True,
                order=order,
            )
            order += 1
        for item in data["destinations"]:
            Destination.objects.create(
                slug=unique_slug(item["slug"]),
                name=item["name"],
                country=item["country"],
                tagline=item["description"],
                description=item["description"],
                image=item["image"],
                tag=item.get("tag", ""),
                category=item.get("category", ""),
                badge_style=(item.get("tag_style", "").split()[-1] if item.get("tag_style") else ""),
                rating=4.8,
                tours_count=item.get("tours_count", 0),
                starting_price=item.get("starting_price", 0),
                order=order,
            )
            order += 1

        Tour.objects.all().delete()
        order = 0
        seen_titles = set()
        for featured, items in ((True, data["home_tours"]), (False, data["tours_page"])):
            for item in items:
                if item["title"] in seen_titles:
                    continue
                seen_titles.add(item["title"])
                Tour.objects.create(
                    slug=slugify(item["title"]),
                    title=item["title"],
                    summary=item.get("summary", ""),
                    description=item.get("summary", ""),
                    image=item["image"],
                    badge=item.get("badge", ""),
                    badge_type=item.get("badge_type", ""),
                    price=item.get("price", 0),
                    duration_days=item.get("duration_days", 1),
                    group_size=item.get("group_size", 10),
                    highlights=item.get("highlights", []),
                    includes=[
                        "Accommodation",
                        "Expert local guide",
                        "Daily breakfast",
                        "Airport transfers",
                    ],
                    rating=item.get("rating", 0),
                    reviews_count=item.get("reviews_count", 0),
                    featured=featured,
                    order=order,
                )
                order += 1

        GalleryImage.objects.all().delete()
        for i, item in enumerate(data["gallery"]):
            GalleryImage.objects.create(
                image=item["image"], title=item["title"], category=item["category"], order=i
            )

        BlogPost.objects.all().delete()
        article = data["blog_article"]
        for i, item in enumerate(data["blog_posts"]):
            BlogPost.objects.create(
                slug=item["slug"],
                title=item["title"],
                excerpt=item["excerpt"],
                content=item["excerpt"],
                image=item["image"],
                author="BootstrapMade",
                published_date=parse_date(item["date"]),
                category=item["category"],
                comments_count=4 + i,
            )
        if article["paragraphs"]:
            BlogPost.objects.create(
                slug=slugify(article["title"])[:60],
                title=article["title"],
                excerpt=article["paragraphs"][0][:220],
                content="\n\n".join(article["paragraphs"]),
                image=article["image"] or "/assets/img/blog/blog-post-1.webp",
                author="Admin",
                published_date=date(2022, 4, 14),
                category="Design",
                comments_count=12,
                featured=True,
            )

        FAQ.objects.all().delete()
        for i, item in enumerate(data["faqs"]):
            FAQ.objects.create(
                question=item["question"],
                answer=item["answer"],
                category=item.get("category", "General Inquiries"),
                order=i,
            )

        self.stdout.write(
            self.style.SUCCESS(
                f"Seeded {Stat.objects.count()} stats, {Feature.objects.count()} features, "
                f"{Testimonial.objects.count()} testimonials, {Destination.objects.count()} destinations, "
                f"{Tour.objects.count()} tours, {GalleryImage.objects.count()} gallery images, "
                f"{BlogPost.objects.count()} blog posts, {FAQ.objects.count()} FAQs."
            )
        )
