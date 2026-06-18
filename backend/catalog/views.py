from rest_framework import viewsets, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.decorators import action
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter

from .models import Component, Build
from .serializers import ComponentSerializer, BuildSerializer
from .services.compatability import check_compatibility
from .services.comparison import compare_builds
from .services.recommendation import recommend_build

class ComponentViewSet(viewsets.ModelViewSet):
    queryset = Component.objects.all()
    serializer_class = ComponentSerializer
    filter_backends = [DjangoFilterBackend, SearchFilter]
    filterset_fields = ["category", "brand", "socket", "memory_type"]
    search_fields = ["name", "brand", "series", "generation"]


class BuildViewSet(viewsets.ModelViewSet):
    queryset = Build.objects.all()
    serializer_class = BuildSerializer

    def get_queryset(self):
        queryset = Build.objects.select_related(
            "cpu", "gpu", "motherboard", "ram", "storage", "psu", "cabinet"
        )
        firebase_uid = self.request.query_params.get("firebase_uid")
        if firebase_uid:
            queryset = queryset.filter(firebase_uid=firebase_uid)
        return queryset

    @action(detail=False, methods=["post"])
    def compare(self, request):
        build_a_id = request.data.get("build_a")
        build_b_id = request.data.get("build_b")

        try:
            build_a = Build.objects.get(pk=build_a_id)
            build_b = Build.objects.get(pk=build_b_id)
        except Build.DoesNotExist:
            return Response(
                {"error": "One or both target configuration nodes were not found in the records database."},
                status=status.HTTP_404_NOT_FOUND,
            )

        result = compare_builds(build_a, build_b)
        return Response(result)

    @action(detail=False, methods=["post"])
    def recommend(self, request):
        budget = request.data.get("budget")
        purpose = request.data.get("purpose")

        if not budget or not purpose:
            return Response(
                {"error": "Both target budget parameter limits and utilization purpose choices are required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        result = recommend_build(budget=budget, purpose=purpose)
        return Response(result)


class CompatibilityAPIView(APIView):
    """Handles raw component check requests from the frontend forms before a build object is created."""
    def post(self, request):
        result = check_compatibility(request.data)
        return Response(result)