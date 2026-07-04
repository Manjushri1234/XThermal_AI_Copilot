import { useState } from "react";

function InputForm({ onPredict }) {
  const [tdp, setTdp] = useState(150);
  const [airVelocity, setAirVelocity] = useState(5);
  const [timConductivity, setTimConductivity] = useState(6);

  const handleSubmit = (e) => {
    e.preventDefault();

    onPredict({
      tdp: Number(tdp),
      air_velocity: Number(airVelocity),
      tim_conductivity: Number(timConductivity),
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2
        style={{
          marginBottom: "30px",
          color: "#1e3a8a",
          fontSize: "28px",
          textAlign: "center",
          fontWeight: "700",
        }}
      >
        ⚙️ Thermal Input Parameters
      </h2>

      {/* Thermal Design Power */}
      <div style={{ marginBottom: "25px" }}>
        <label
          style={{
            display: "block",
            marginBottom: "10px",
            fontWeight: "600",
            color: "#334155",
            fontSize: "17px",
          }}
        >
          🔥 Thermal Design Power (W)
        </label>

        <input
          type="number"
          value={tdp}
          onChange={(e) => setTdp(e.target.value)}
          placeholder="Enter Thermal Design Power"
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "14px",
            border: "1px solid #d1d5db",
            fontSize: "17px",
            outline: "none",
            boxSizing: "border-box",
            background: "#f8fafc",
          }}
        />
      </div>

      {/* Air Velocity */}
      <div style={{ marginBottom: "25px" }}>
        <label
          style={{
            display: "block",
            marginBottom: "10px",
            fontWeight: "600",
            color: "#334155",
            fontSize: "17px",
          }}
        >
          💨 Air Velocity (m/s)
        </label>

        <input
          type="number"
          step="0.1"
          value={airVelocity}
          onChange={(e) => setAirVelocity(e.target.value)}
          placeholder="Enter Air Velocity"
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "14px",
            border: "1px solid #d1d5db",
            fontSize: "17px",
            outline: "none",
            boxSizing: "border-box",
            background: "#f8fafc",
          }}
        />
      </div>

      {/* TIM Conductivity */}
      <div style={{ marginBottom: "35px" }}>
        <label
          style={{
            display: "block",
            marginBottom: "10px",
            fontWeight: "600",
            color: "#334155",
            fontSize: "17px",
          }}
        >
          🧊 TIM Conductivity (W/mK)
        </label>

        <input
          type="number"
          step="0.1"
          value={timConductivity}
          onChange={(e) => setTimConductivity(e.target.value)}
          placeholder="Enter TIM Conductivity"
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "14px",
            border: "1px solid #d1d5db",
            fontSize: "17px",
            outline: "none",
            boxSizing: "border-box",
            background: "#f8fafc",
          }}
        />
      </div>

      {/* Predict Button */}
      <button
        type="submit"
        style={{
          width: "100%",
          padding: "18px",
          background: "linear-gradient(90deg,#2563eb,#4f46e5)",
          color: "white",
          border: "none",
          borderRadius: "16px",
          cursor: "pointer",
          fontSize: "20px",
          fontWeight: "700",
          boxShadow: "0 10px 20px rgba(37,99,235,0.3)",
          transition: "0.3s",
        }}
      >
        🔥 Predict Thermal Performance
      </button>
    </form>
  );
}

export default InputForm;