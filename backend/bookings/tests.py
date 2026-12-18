
from django.test import TestCase
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework.reverse import reverse

from .models import LessonPackage


class LessonPackageModelTests(TestCase):

    def test_package_string_representation(self):
        package = LessonPackage.objects.create(
            name="Beginner Driving Lessons",
            slug="beginner-driving-lessons",
            description="Learn driving from the basics.",
            lesson_count=5,
            lesson_duration=60,
            price="150.00",
        )

        self.assertEqual(str(package), "Beginner Driving Lessons")


class PublicPackageAPITests(APITestCase):

    def setUp(self):
        self.url = reverse("public-packages")

        LessonPackage.objects.create(
            name="Confidence Builder",
            slug="confidence-builder",
            description="Build driving confidence.",
            lesson_count=10,
            price="280.00",
        )

        LessonPackage.objects.create(
            name="Beginner Driving Lessons",
            slug="beginner-driving-lessons",
            description="Learn driving basics.",
            lesson_count=5,
            price="150.00",
        )

        LessonPackage.objects.create(
            name="Inactive Package",
            slug="inactive-package",
            description="This package should not appear.",
            lesson_count=3,
            price="100.00",
            is_active=False,
        )

    def test_public_package_api_returns_200(self):
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_only_active_packages_are_displayed(self):
        response = self.client.get(self.url)

        self.assertEqual(len(response.data), 2)

        package_names = [item["name"] for item in response.data]
        self.assertNotIn("Inactive Package", package_names)

    def test_packages_are_ordered_by_price(self):
        response = self.client.get(self.url)

        prices = [float(item["price"]) for item in response.data]
        self.assertEqual(prices, sorted(prices))

    def test_package_response_contains_required_fields(self):
        response = self.client.get(self.url)

        expected_fields = {
            "id", "name", "slug", "description",
            "lesson_count", "lesson_duration",
            "price", "is_featured",
        }

        self.assertTrue(expected_fields.issubset(response.data[0].keys()))
