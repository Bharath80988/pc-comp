from decimal import Decimal


def get_total_price(build):
    total = Decimal("0.00")
    components = [
        build.cpu,
        build.gpu,
        build.motherboard,
        build.ram,
        build.storage,
        build.psu,
        build.cabinet,
    ]
    for component in components:
        if component:
            total += component.price
    return total


def compare_builds(build_a, build_b):
    price_a = get_total_price(build_a)
    price_b = get_total_price(build_b)

    get_name = lambda comp: comp.name if comp else "None Assigned"

    return {
        "build_a_price": float(price_a),
        "build_b_price": float(price_b),
        "price_difference": float(price_b - price_a),
        "cheaper_build": (
            build_a.id
            if price_a < price_b
            else build_b.id if price_b < price_a else None
        ),
        "rows": [
            {
                "feature": "Total System Evaluation Cost",
                "a": f"₹{price_a:,}",
                "b": f"₹{price_b:,}",
            },
            {
                "feature": "Central Processing Unit",
                "a": get_name(build_a.cpu),
                "b": get_name(build_b.cpu),
            },
            {
                "feature": "Graphics Core Processing",
                "a": get_name(build_a.gpu),
                "b": get_name(build_b.gpu),
            },
            {
                "feature": "Motherboard Integration Core",
                "a": get_name(build_a.motherboard),
                "b": get_name(build_b.motherboard),
            },
            {
                "feature": "Memory Array Block",
                "a": get_name(build_a.ram),
                "b": get_name(build_b.ram),
            },
            {
                "feature": "Storage Storage Matrix",
                "a": get_name(build_a.storage),
                "b": get_name(build_b.storage),
            },
            {
                "feature": "Power Infrastructure Module",
                "a": get_name(build_a.psu),
                "b": get_name(build_b.psu),
            },
            {
                "feature": "Chassis Frame",
                "a": get_name(build_a.cabinet),
                "b": get_name(build_b.cabinet),
            },
        ],
    }
