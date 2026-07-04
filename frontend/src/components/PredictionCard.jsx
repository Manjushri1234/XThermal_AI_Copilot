function PredictionCard({ prediction }) {
  const temp = prediction.Junction_Temperature;

  let status = "SAFE";
  let color = "#16a34a";
  let bgColor = "#dcfce7";

  if (temp > 80) {
    status = "WARNING";
    color = "#d97706";
    bgColor = "#fef3c7";
  }

  if (temp > 95) {
    status = "CRITICAL";
    color = "#dc2626";
    bgColor = "#fee2e2";
  }

  return (
    <div
      style={{
        marginTop: 35,
        background: "#ffffff",
        borderRadius: "22px",
        padding: "30px",
        boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <h2
          style={{
            margin: 0,
            color: "#1e3a8a",
            fontSize: "28px",
          }}
        >
          🌡 Thermal Prediction
        </h2>

        <div
          style={{
            background: bgColor,
            color: color,
            padding: "8px 18px",
            borderRadius: "25px",
            fontWeight: "bold",
            fontSize: "15px",
          }}
        >
          {status}
        </div>
      </div>

      {/* Cards */}
      <div
        style={{
          display: "flex",
          gap: "25px",
          flexWrap: "wrap",
        }}
      >
        {/* Junction Temperature */}
        <div
          style={{
            flex: 1,
            minWidth: "250px",
            background: "#f8fafc",
            borderRadius: "18px",
            padding: "25px",
            borderLeft: `6px solid ${color}`,
          }}
        >
          <div
            style={{
              color: "#64748b",
              fontSize: "16px",
              marginBottom: "12px",
            }}
          >
            🌡 Junction Temperature
          </div>

          <div
            style={{
              fontSize: "42px",
              fontWeight: "700",
              color: color,
            }}
          >
            {temp} °C
          </div>
        </div>

        {/* Thermal Resistance */}
        <div
          style={{
            flex: 1,
            minWidth: "250px",
            background: "#f8fafc",
            borderRadius: "18px",
            padding: "25px",
            borderLeft: "6px solid #0f766e",
          }}
        >
          <div
            style={{
              color: "#64748b",
              fontSize: "16px",
              marginBottom: "12px",
            }}
          >
            ⚡ Thermal Resistance
          </div>

          <div
            style={{
              fontSize: "42px",
              fontWeight: "700",
              color: "#0f766e",
            }}
          >
            {prediction.Thermal_Resistance}
          </div>

          <div
            style={{
              marginTop: "8px",
              color: "#64748b",
              fontSize: "14px",
            }}
          >
            °C/W
          </div>
        </div>
      </div>

      {/* Summary */}
      <div
        style={{
          marginTop: "30px",
          background: "#eff6ff",
          padding: "18px",
          borderRadius: "15px",
          borderLeft: "5px solid #2563eb",
        }}
      >
        <strong style={{ color: "#1e3a8a" }}>
          📊 Thermal Health Summary
        </strong>

        <p
          style={{
            marginTop: "10px",
            color: "#475569",
            lineHeight: "1.7",
          }}
        >
          The processor is currently operating in the{" "}
          <strong style={{ color }}>{status}</strong> range with a junction
          temperature of <strong>{temp} °C</strong>. The calculated thermal
          resistance is{" "}
          <strong>{prediction.Thermal_Resistance} °C/W</strong>, indicating the
          overall heat transfer performance of the cooling system.
        </p>
      </div>
    </div>
  );
}

export default PredictionCard;