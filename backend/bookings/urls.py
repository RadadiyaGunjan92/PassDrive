from django.urls import path
from .views import PublicPackageListView

urlpatterns = [
    path(
        "public/packages/",
        PublicPackageListView.as_view(),
        name="public-packages",
    ),
]