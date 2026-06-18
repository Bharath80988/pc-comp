from catalog.models import Component


def check_compatibility(data):
    issues = []

    is_dict = isinstance(data, dict)

    def fetch_part(key):
        if is_dict:
            part_id = data.get(key)
            return Component.objects.filter(id=part_id).first() if part_id else None
        return getattr(data, key, None)

    cpu = fetch_part("cpu")
    gpu = fetch_part("gpu")
    motherboard = fetch_part("motherboard")
    ram = fetch_part("ram")
    psu = fetch_part("psu")
    cabinet = fetch_part("cabinet")

    if cpu and motherboard and cpu.socket and motherboard.socket:
        if cpu.socket.strip().lower() != motherboard.socket.strip().lower():
            issues.append(
                f"Pin Socket Type Conflict: Selected CPU asks for [{cpu.socket}], but motherboard handles [{motherboard.socket}]."
            )

    if motherboard and ram and motherboard.memory_type and ram.memory_type:
        if motherboard.memory_type.strip().lower() != ram.memory_type.strip().lower():
            issues.append(
                f"RAM Architecture Mismatch: Motherboard runs [{motherboard.memory_type}] channels, but selected memory is [{ram.memory_type}]."
            )

    calculated_load = 0
    if cpu and cpu.wattage:
        calculated_load += cpu.wattage
    if gpu and gpu.wattage:
        calculated_load += gpu.wattage

    required_minimum = int(calculated_load * 1.25)

    if psu and psu.wattage:
        if psu.wattage < required_minimum:
            issues.append(
                f"Power Overhead Underflow: System needs at least {required_minimum}W capacity, chosen PSU delivers {psu.wattage}W."
            )

    if motherboard and cabinet:
        m_form = motherboard.form_factor or motherboard.get_spec_attribute(
            "form_factor"
        )
        c_form = cabinet.form_factor or cabinet.get_spec_attribute("form_factor")

    return {
        "is_compatible": len(issues) == 0,
        "issues": issues,
        "power_estimate": required_minimum if calculated_load > 0 else None,
    }
