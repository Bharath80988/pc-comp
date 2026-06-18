from catalog.models import Component


def recommend_build(budget, purpose):
    budget = float(budget)
    purpose_lower = purpose.lower()

    if "gaming" in purpose_lower:
        ratios = {
            "GPU": 0.40,
            "CPU": 0.20,
            "Motherboard": 0.12,
            "RAM": 0.08,
            "Storage": 0.08,
            "PSU": 0.07,
            "Cabinet": 0.05,
        }
    elif "ai" in purpose_lower or "ml" in purpose_lower:
        ratios = {
            "GPU": 0.50,
            "CPU": 0.15,
            "Motherboard": 0.12,
            "RAM": 0.10,
            "Storage": 0.05,
            "PSU": 0.05,
            "Cabinet": 0.03,
        }
    elif "workstation" in purpose_lower or "edit" in purpose_lower:
        ratios = {
            "CPU": 0.35,
            "GPU": 0.25,
            "RAM": 0.15,
            "Motherboard": 0.10,
            "Storage": 0.07,
            "PSU": 0.05,
            "Cabinet": 0.03,
        }
    else:
        ratios = {
            "CPU": 0.25,
            "GPU": 0.25,
            "Motherboard": 0.15,
            "RAM": 0.10,
            "Storage": 0.10,
            "PSU": 0.10,
            "Cabinet": 0.05,
        }

    recommended_components = []
    total_calculated = 0

    for category, ratio in ratios.items():
        allocated_sub_budget = budget * ratio

        # Look for optimal hardware under the target sub-tier allocation
        part = (
            Component.objects.filter(category=category, price__lte=allocated_sub_budget)
            .order_by("-price")
            .first()
        )

        # Fallback: If budget is too low for current pool inventory, grab the lowest cost variant
        if not part:
            part = Component.objects.filter(category=category).order_by("price").first()

        if part:
            recommended_components.append(
                {
                    "id": part.id,
                    "name": part.name,
                    "brand": part.brand,
                    "category": part.category,
                    "price": float(part.price),
                }
            )
            total_calculated += float(part.price)

    return {
        "budget_ceiling": budget,
        "purpose_strategy": purpose,
        "total_calculated": total_calculated,
        "components": recommended_components,
    }
