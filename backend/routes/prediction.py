from fastapi import APIRouter
from pydantic import BaseModel

from services.predictor import predict_thermal
from services.recommender import generate_recommendation
from services.ai_explainer import explain_prediction

router = APIRouter()


class PredictionRequest(BaseModel):
    tdp: float
    air_velocity: float
    tim_conductivity: float


@router.post("/predict")
def predict(request: PredictionRequest):

    # ==========================
    # ML Prediction
    # ==========================
    result = predict_thermal(
        request.tdp,
        request.air_velocity,
        request.tim_conductivity
    )

    # ==========================
    # Recommendation Engine
    # ==========================
    recommendations = generate_recommendation(
        result["Thermal_Resistance"],
        result["Junction_Temperature"]
    )

    # ==========================
    # AI Explanation
    # ==========================
    explanation = explain_prediction(
        request.tdp,
        request.air_velocity,
        request.tim_conductivity,
        result["Thermal_Resistance"],
        result["Junction_Temperature"]
    )

    # ==========================
    # API Response
    # ==========================
    return {
        "prediction": result,
        "recommendations": recommendations,
        "explanation": explanation
    }