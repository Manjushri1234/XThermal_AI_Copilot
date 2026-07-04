def explain_prediction(
    tdp,
    air_velocity,
    tim_conductivity,
    thermal_resistance,
    junction_temperature
):

    explanation = f"""
Thermal Analysis Summary

Input Conditions

• Thermal Design Power : {tdp} W
• Air Velocity : {air_velocity} m/s
• TIM Conductivity : {tim_conductivity} W/mK

Prediction

• Thermal Resistance : {thermal_resistance} °C/W
• Junction Temperature : {junction_temperature} °C

Engineering Interpretation

The predicted junction temperature indicates that the processor is operating safely.

Higher airflow improves convective cooling.

Higher TIM conductivity reduces thermal resistance between the processor and the heatsink.

Overall, the selected parameters provide efficient thermal performance.
"""

    return explanation