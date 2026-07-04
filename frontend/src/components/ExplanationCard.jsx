function ExplanationCard({ explanation }) {
  if (!explanation) return null;

  return (
    <div
      style={{
        background: "#ffffff",
        marginTop: "35px",
        padding: "30px",
        borderRadius: "22px",
        boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <div
          style={{
            width: "55px",
            height: "55px",
            borderRadius: "50%",
            background: "#dbeafe",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "28px",
            marginRight: "15px",
          }}
        >
          🤖
        </div>

        <div>
          <h2
            style={{
              margin: 0,
              color: "#1e3a8a",
            }}
          >
            AI Engineering Explanation
          </h2>

          <p
            style={{
              margin: "6px 0 0 0",
              color: "#64748b",
            }}
          >
            Generated using Machine Learning and Gemini AI
          </p>
        </div>
      </div>

      {/* Explanation */}

      <div
        style={{
          background: "#f8fafc",
          padding: "25px",
          borderRadius: "18px",
          borderLeft: "6px solid #2563eb",
        }}
      >
        <pre
          style={{
            whiteSpace: "pre-wrap",
            fontFamily: "inherit",
            lineHeight: "1.9",
            fontSize: "16px",
            color: "#334155",
            margin: 0,
          }}
        >
          {explanation}
        </pre>
      </div>
    </div>
  );
}

export default ExplanationCard;