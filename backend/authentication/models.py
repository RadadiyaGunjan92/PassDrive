
from django.contrib.auth.models import AbstractUser


class CoreUser(AbstractUser):
    """
    Custom user model for PassDrive.
    Supports pupil, instructor and admin accounts.
    """

    class Meta:
        db_table = "core_users"
        verbose_name = "User"
        verbose_name_plural = "Users"

    def __str__(self):
        return self.username
