from django.db import models
from django.contrib.auth.models import User


class Component(models.Model):
    CATEGORY_CHOICES = [
        ("CPU", "CPU"),
        ("GPU", "GPU"),
        ("Motherboard", "Motherboard"),
        ("RAM", "RAM"),
        ("Storage", "Storage"),
        ("PSU", "PSU"),
        ("Cabinet", "Cabinet"),
    ]

    name = models.CharField(max_length=255)
    brand = models.CharField(max_length=100)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    price = models.DecimalField(max_digits=10, decimal_places=2)

    # Universal Validation Fields
    socket = models.CharField(
        max_length=50, blank=True, null=True
    )  # CPUs, Motherboards
    memory_type = models.CharField(
        max_length=50, blank=True, null=True
    )  # Motherboards, RAM (e.g., DDR5)
    wattage = models.IntegerField(
        blank=True, null=True
    )  # CPUs, GPUs (TDP), PSUs (Output Capacity)
    capacity = models.CharField(max_length=50, blank=True, null=True)  # RAM, Storage

    # Category-Specific Extension Fields
    form_factor = models.CharField(
        max_length=50, blank=True, null=True
    )  # Motherboards, Cabinets (e.g., ATX, ITX)
    series = models.CharField(
        max_length=100, blank=True, null=True
    )  # CPUs (Ryzen 7), GPUs (RTX 40-Series)
    generation = models.CharField(
        max_length=100, blank=True, null=True
    )  # Architecture Generation lines

    image_url = models.URLField(blank=True, null=True)
    specs = models.JSONField(
        default=dict, blank=True
    )  # Catch-all for cooling, fan mounts, speed timings

    def __str__(self):
        return f"[{self.category}] {self.brand} {self.name}"

    def get_spec_attribute(self, key, fallback=None):
        """Safe extraction method to read properties from custom JSON configurations."""
        return (
            self.specs.get(key, fallback) if isinstance(self.specs, dict) else fallback
        )


class Build(models.Model):
    # Field renamed to match your requested URL parameter (firebase_uid) tracking logic cleanly
    firebase_uid = models.CharField(
        max_length=255, db_index=True, blank=True, null=True
    )
    name = models.CharField(max_length=255)

    cpu = models.ForeignKey(
        Component,
        related_name="build_cpu",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
    )
    gpu = models.ForeignKey(
        Component,
        related_name="build_gpu",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
    )
    motherboard = models.ForeignKey(
        Component,
        related_name="build_motherboard",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
    )
    ram = models.ForeignKey(
        Component,
        related_name="build_ram",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
    )
    storage = models.ForeignKey(
        Component,
        related_name="build_storage",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
    )
    psu = models.ForeignKey(
        Component,
        related_name="build_psu",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
    )
    cabinet = models.ForeignKey(
        Component,
        related_name="build_cabinet",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Build: {self.name} (Owner: {self.firebase_uid})"
