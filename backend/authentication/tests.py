
from django.test import TestCase

from .models import CoreUser


class CoreUserModelTests(TestCase):

    def test_user_creation(self):
        user = CoreUser.objects.create_user(
            username="testpupil",
            email="pupil@example.com",
            password="TestPass@123"
        )

        self.assertEqual(user.username, "testpupil")
        self.assertEqual(user.email, "pupil@example.com")

    def test_user_string_representation(self):
        user = CoreUser.objects.create_user(
            username="testinstructor",
            password="TestPass@123"
        )

        self.assertEqual(str(user), "testinstructor")

    def test_user_password_is_hashed(self):
        user = CoreUser.objects.create_user(
            username="secureuser",
            password="TestPass@123"
        )

        self.assertNotEqual(user.password, "TestPass@123")
        self.assertTrue(user.check_password("TestPass@123"))
