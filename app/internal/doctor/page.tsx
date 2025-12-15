"use client";

import { useEffect, useState } from "react";

type Result = {
  sessionId: string;
  finishedAt: string;
  decision: {
    trafficLight: "GREEN" | "YELLOW" | "RED";
    recommendation: string;
  };
  answers: Record<string, string>;
};

export default function DoctorView() {
  const [data, setData] = useState<Result | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("belaforma_internal_result");
    if (raw) setData(JSON.parse(raw));
  }, []);

  if (!data) {
    return <p style={{ padding: 40 }}>Keine Daten verfügbar.</p>;
  }

  const colorMap = {
    GREEN: "#2e7d32",
    YELLOW: "#f9a825",
    RED: "#c62828"
  };

  return (
    <div
      style={{
        padding: 48,
        fontFamily: "Inter, system-ui, sans-serif",
        background: "#f4f6f8",
        minHeight: "100vh"
      }}
    >
      <h1 style={{ marginBottom: 8 }}>
        Bela Forma – Interne Vorab-Qualifizierung
      </h1>

      <p style={{ color: "#c62828", fontWeight: 600, marginBottom: 32 }}>
        ⚠️ Nur für die Praxis – nicht patientensichtbar
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 32
        }}
      >
        {/* ENTSCHEIDUNG */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: 24,
            boxShadow: "0 6px 18px rgba(0,0,0,0.08)"
          }}
        >
          <h2 style={{ marginBottom: 16 }}>Ärztliche Einschätzung</h2>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 12
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: "50%",
                background: colorMap[data.decision.trafficLight]
              }}
            />
            <strong>Ampel: {data.decision.trafficLight}</strong>
          </div>

          <p style={{ marginBottom: 24 }}>
            <strong>Empfehlung:</strong><br />
            {data.decision.recommendation}
          </p>

          <div style={{ display: "flex", gap: 12 }}>
            <button style={primaryBtn}>Termin priorisieren</button>
            <button style={secondaryBtn}>Rückruf anfordern</button>
          </div>
        </div>

        {/* ANTWORTEN */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: 24,
            boxShadow: "0 6px 18px rgba(0,0,0,0.08)"
          }}
        >
          <h2 style={{ marginBottom: 16 }}>Patientenangaben</h2>

          {Object.entries(data.answers).map(([key, val]) => (
            <p key={key} style={{ marginBottom: 8 }}>
              <strong>{key}:</strong> {val}
            </p>
          ))}

          <hr style={{ margin: "16px 0" }} />

          <p style={{ fontSize: 14, color: "#555" }}>
            <strong>Session-ID:</strong> {data.sessionId}
            <br />
            <strong>Abgeschlossen:</strong>{" "}
            {new Date(data.finishedAt).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}

const primaryBtn = {
  padding: "10px 16px",
  borderRadius: 8,
  border: "none",
  background: "#c9a96a",
  color: "#fff",
  fontWeight: 600,
  cursor: "pointer"
};

const secondaryBtn = {
  padding: "10px 16px",
  borderRadius: 8,
  border: "1px solid #999",
  background: "#fff",
  color: "#333",
  fontWeight: 600,
  cursor: "pointer"
};
