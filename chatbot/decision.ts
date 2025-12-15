type DecisionLevel = "GREEN" | "YELLOW" | "RED";

export function evaluateDecision(
  answers: Record<string, string>
): {
  level: DecisionLevel;
  recommendation: string;
} {
  let score = 0;

  if (answers.TIMING === "soon") score += 2;
  if (answers.MOTIVATION === "natural") score += 1;

  if (score >= 3) {
    return {
      level: "GREEN",
      recommendation: "Hohe Eignung – Termin vorschlagen.",
    };
  }

  if (score >= 1) {
    return {
      level: "YELLOW",
      recommendation: "Beratung sinnvoll – Erwartungsmanagement nötig.",
    };
  }

  return {
    level: "RED",
    recommendation: "Aktuell keine OP-Empfehlung.",
    };
}
