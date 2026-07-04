function ThermalGauge({ temperature }) {
  const percentage = Math.min((temperature / 120) * 100, 100);

  let color = "#16a34a";
  let status = "SAFE";
  let bgColor = "#dcfce7";

  if (temperature > 80) {
    color = "#d97706";
    status = "WARNING";
    bgColor = "#fef3c7";
  }

  if (temperature > 95) {
    color = "#dc2626";
    status = "CRITICAL";
    bgColor = "#fee2e2";
  }

  return (
    <div
      style={{
        background: "#ffffff",
        marginTop: 35,
        padding: "30px",
        borderRadius: "22px",
        boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <h2
          style={{
            margin: 0,
            color: "#1e3a8a",
            fontSize: "28px",
          }}
        >
          🌡 Thermal Health Monitor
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

      {/* Temperature */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "25px",
        }}
      >
        <div
          style={{
            fontSize: "52px",
            fontWeight: "700",
            color: color,
          }}
        >
          {temperature} °C
        </div>

        <div
          style={{
            color: "#64748b",
            marginTop: "8px",
            fontSize: "16px",
          }}
        >
          Maximum Safe Limit : 120 °C
        </div>
      </div>

      {/* Progress Bar */}
      <div
        style={{
          height: "26px",
          background: "#e5e7eb",
          borderRadius: "50px",
          overflow: "hidden",
          marginBottom: "15px",
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${color}, ${color})`,
            transition: "width 0.8s ease",
            borderRadius: "50px",
          }}
        ></div>
      </div>

      {/* Percentage */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          color: "#475569",
          fontSize: "15px",
        }}
      >
        <span>0 °C</span>

        <strong>{percentage.toFixed(1)}%</strong>

        <span>120 °C</span>
      </div>

      {/* Status Box */}
      <div
        style={{
          marginTop: "25px",
          background: "#f8fafc",
          borderLeft: `5px solid ${color}`,
          borderRadius: "15px",
          padding: "18px",
        }}
      >
        <strong
          style={{
            color: color,
            fontSize: "17px",
          }}
        >
          System Status : {status}
        </strong>

        <p
          style={{
            marginTop: "10px",
            color: "#475569",
            lineHeight: "1.7",
          }}
        >
          {status === "SAFE" &&
            "The processor is operating within the recommended thermal range. Cooling performance is healthy."}

          {status === "WARNING" &&
            "The processor temperature is rising. Consider increasing airflow or improving the cooling solution."}

          {status === "CRITICAL" &&
            "Critical thermal condition detected. Immediate cooling improvements are recommended to prevent thermal throttling."}
        </p>
      </div>
    </div>
  );
}

export default ThermalGauge;