import os
import joblib
import pandas as pd

# ==========================
# Load Model
# ==========================

BASE_DIR = os.path.dirname(os.path.dirname(__file__))

MODEL_PATH = os.path.join(
    BASE_DIR,
    "models",
    "random_forest.pkl"
)

model = joblib.load(MODEL_PATH)


# ==========================
# Prediction Function
# ==========================

def predict_thermal(tdp, air_velocity, tim_conductivity):

    input_data = pd.DataFrame({
        "TDP": [tdp],
        "Air_Velocity": [air_velocity],
        "TIM_Conductivity": [tim_conductivity]
    })

    prediction = model.predict(input_data)

    thermal_resistance = prediction[0][0]
    junction_temperature = prediction[0][1]

    return {
        "Thermal_Resistance": round(float(thermal_resistance), 4),
        "Junction_Temperature": round(float(junction_temperature), 2)
    }