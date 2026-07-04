import "./App.css";
import { useState } from "react";

import InputForm from "./components/InputForm";
import PredictionCard from "./components/PredictionCard";
import ThermalGauge from "./components/ThermalGauge";
import RecommendationCard from "./components/RecommendationCard";
import ExplanationCard from "./components/ExplanationCard";
import Chatbot from "./components/Chatbot";

import { predictThermal } from "./services/api";

function App() {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePrediction = async (data) => {
    try {
      setLoading(true);

      console.log("Sending:", data);

      const result = await predictThermal(data);

      console.log("Backend Response:", result);

      setPrediction(result);
    } catch (error) {
      console.error("ERROR:", error);

      if (error.message) {
        alert(error.message);
      } else {
        alert("Prediction Failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f7fb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px",
      }}
    >
      <div
        style={{
          width: "750px",
          background: "white",
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        }}
      >
        <h1>XThermal AI Copilot</h1>

        <p>Predict processor thermal performance using AI.</p>

        <hr />

        <InputForm onPredict={handlePrediction} />

        {loading && (
          <div
            style={{
              marginTop: "25px",
              textAlign: "center",
              fontSize: "22px",
              color: "#2563eb",
              fontWeight: "bold",
            }}
          >
            ⏳ AI is analyzing thermal performance...
          </div>
        )}

        {prediction && (
          <>
            <PredictionCard prediction={prediction.prediction} />

            <ThermalGauge
              temperature={prediction.prediction.Junction_Temperature}
            />

            <RecommendationCard
              recommendations={prediction.recommendations}
            />

            <ExplanationCard
              explanation={prediction.explanation}
            />

            <Chatbot />
          </>
        )}
      </div>
    </div>
  );
}

export default App;