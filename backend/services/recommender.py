# ==========================
# Recommendation Engine
# ==========================

def generate_recommendation(
    thermal_resistance,
    junction_temperature
):
    recommendations = []

    # Temperature Check
    if junction_temperature > 90:
        recommendations.append(
            "High junction temperature detected. Increase airflow or improve cooling."
        )
    elif junction_temperature > 75:
        recommendations.append(
            "Junction temperature is acceptable but could be optimized."
        )
    else:
        recommendations.append(
            "System temperature is within the recommended operating range."
        )

    # Thermal Resistance Check
    if thermal_resistance > 0.35:
        recommendations.append(
            "Thermal resistance is high. Consider improving TIM conductivity or heatsink design."
        )
    else:
        recommendations.append(
            "Thermal resistance is low, indicating efficient heat transfer."
        )

    return recommendations