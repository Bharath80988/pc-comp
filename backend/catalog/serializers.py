from rest_framework import serializers
from .models import Component, Build


class ComponentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Component
        fields = "__all__"


class BuildSerializer(serializers.ModelSerializer):
    cpu_name = serializers.CharField(source="cpu.name", read_only=True)

    gpu_name = serializers.CharField(source="gpu.name", read_only=True)

    motherboard_name = serializers.CharField(source="motherboard.name", read_only=True)

    ram_name = serializers.CharField(source="ram.name", read_only=True)

    storage_name = serializers.CharField(source="storage.name", read_only=True)

    psu_name = serializers.CharField(source="psu.name", read_only=True)
    
    cabinet_name = serializers.CharField(source="cabinet.name", read_only=True)

    class Meta:
        model = Build
        fields = "__all__"
