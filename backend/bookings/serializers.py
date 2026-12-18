
from rest_framework import serializers
from .models import LessonPackage


class LessonPackageSerializer(serializers.ModelSerializer):
    class Meta:
        model = LessonPackage
        fields = [
            "id",
            "name",
            "slug",
            "description",
            "lesson_count",
            "lesson_duration",
            "price",
            "is_featured",
        ]
