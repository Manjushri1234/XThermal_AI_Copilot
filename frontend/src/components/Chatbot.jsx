import { useState } from "react";
import { askAI } from "../services/api";

function Chatbot() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (question.trim() === "") {
      alert("Please enter a question.");
      return;
    }

    try {
      setLoading(true);

      const result = await askAI(question);

      setAnswer(result.answer);
    } catch (error) {
      console.error(error);
      alert("AI Chat Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: "white",
        marginTop: 30,
        padding: 25,
        borderRadius: 15,
        boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
      }}
    >
      <h2>🤖 AI Thermal Chatbot</h2>

      <p>Ask anything about processor thermal performance.</p>

      <textarea
        rows="4"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Example: How can I reduce junction temperature?"
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "10px",
          marginTop: "15px",
          fontSize: "16px",
        }}
      />

      <button
        onClick={handleAsk}
        style={{
          marginTop: "15px",
          width: "100%",
          padding: "14px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "10px",
          fontSize: "18px",
          cursor: "pointer",
        }}
      >
        Ask AI
      </button>

      {loading && (
        <p
          style={{
            marginTop: "20px",
            color: "#2563eb",
            fontWeight: "bold",
          }}
        >
          🤖 Gemini is thinking...
        </p>
      )}

      {answer && (
        <div
          style={{
            marginTop: "25px",
            padding: "20px",
            background: "#f4f7fb",
            borderRadius: "12px",
            whiteSpace: "pre-wrap",
          }}
        >
          <h3>💡 AI Answer</h3>

          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default Chatbot;