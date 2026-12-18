
from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import LessonPackage
from .serializers import LessonPackageSerializer


class PublicPackageListView(generics.ListAPIView):
    serializer_class = LessonPackageSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return LessonPackage.objects.filter(
            is_active=True
        ).order_by("price")
