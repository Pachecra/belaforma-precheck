import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

type Answers = Record<string, string>;

/* ---------- Übersetzungs-Maps ---------- */
const TIMING_MAP: Record<string, string> = {
  soon: "Kurzfristig (in den nächsten 4–6 Wochen)",
  medium: "Mittelfristig (in 2–3 Monaten)",
  later: "Langfristig / noch unentschlossen",
};

const SMOKING_MAP: Record<string, string> = {
  no: "Nein",
  occasionally: "Ja, gelegentlich",
  regularly: "Ja, regelmäßig",
};

const CONDITIONS_MAP: Record<string, string> = {
  none: "Keine bekannten Vorerkrankungen",
  yes: "Relevante Vorerkrankungen vorhanden",
  unknown: "Unklar – im Gespräch zu klären",
};

const MEDICATION_MAP: Record<string, string> = {
  no: "Keine regelmäßige Medikation",
  yes: "Regelmäßige Medikation vorhanden",
  clarify: "Medikation soll im Gespräch geklärt werden",
};

const AVAILABILITY_MAP: Record<string, string> = {
  morning: "Vormittags",
  afternoon: "Nachmittags",
  evening: "Abends",
};


function evaluateQualification(answers: Answers) {
  const {
    AREA,
    MOTIVATION,
    TIMING,
    SMOKING,
    CONDITIONS,
    MEDICATION,
    EXPECTATION,
    AVAILABILITY,
  } = answers;

  /* ---------- Verdachts-Eingriff ---------- */
  let suspectedProcedure = "Unklar";
  if (AREA === "face") suspectedProcedure = "Gesichtschirurgischer Eingriff (indikativ)";
  if (AREA === "breast") suspectedProcedure = "Brustchirurgischer Eingriff (indikativ)";
  if (AREA === "body") suspectedProcedure = "Körperformender Eingriff (indikativ)";
  if (AREA === "minimally_invasive") suspectedProcedure = "Minimal-invasiver Eingriff";

  /* ---------- Motivation ---------- */
  let motivationText = "Nicht spezifiziert";
  if (MOTIVATION === "natural")
    motivationText = "Frischer, erholter Eindruck bei natürlichem Erscheinungsbild";
  if (MOTIVATION === "change")
    motivationText = "Deutlich sichtbare ästhetische Veränderung";
  if (MOTIVATION === "functional")
    motivationText = "Funktionelle Verbesserung";
  if (MOTIVATION === "unsure")
    motivationText = "Unsicher – wünscht ärztliche Einschätzung";

  /* ---------- Erwartung ---------- */
  let expectationAssessment = "Realistisch";
  if (EXPECTATION === "high_expectation")
    expectationAssessment = "Erhöhte Erwartungshaltung möglich";
  if (EXPECTATION === "open")
    expectationAssessment = "Offen für ärztliche Empfehlung";

  /* ---------- Ampel ---------- */
  let trafficLight: "🟢" | "🟡" | "🔴" = "🟢";

  if (
    SMOKING === "regularly" ||
    EXPECTATION === "high_expectation" ||
    CONDITIONS === "yes"
  ) {
    trafficLight = "🟡";
  }

  if (
    SMOKING === "regularly" &&
    EXPECTATION === "high_expectation" &&
    CONDITIONS === "yes"
  ) {
    trafficLight = "🔴";
  }

  /* ---------- Ärztliche Ersteinschätzung ---------- */
  let medicalDecision = "Geeignet für Beratungstermin";

  if (trafficLight === "🟡") {
    medicalDecision =
      "Eingeschränkt geeignet – Risiken und Erwartungen im Gespräch klären";
  }

  if (trafficLight === "🔴") {
    medicalDecision =
      "Aktuell nicht OP-geeignet – medizinische Abklärung erforderlich";
  }

  /* ---------- Bewertungen ---------- */
  const priority =
    TIMING === "soon" ? "Hoch" : TIMING === "later" ? "Niedrig" : "Mittel";

  const leadQuality =
    trafficLight === "🟢" && TIMING === "soon"
      ? "Sehr gut"
      : trafficLight === "🔴"
      ? "Kritisch"
      : "Gut";

  const noShowRisk =
    TIMING === "later"
      ? "Moderat"
      : trafficLight === "🔴"
      ? "Hoch"
      : "Gering";

  /* ---------- Team-To-Dos ---------- */
  const todos: string[] = [];

  if (TIMING === "soon")
    todos.push("Termin priorisiert vergeben (hohe Abschlusswahrscheinlichkeit)");
  if (TIMING === "later")
    todos.push("Termin aktiv bestätigen und Erinnerungsmanagement beachten");
  if (SMOKING !== "no")
    todos.push("Nikotinstatus aktiv ansprechen und OP-Relevanz erläutern");
  if (CONDITIONS !== "none")
    todos.push("Vorerkrankungen im Gespräch medizinisch einordnen");
  if (MEDICATION !== "no")
    todos.push("Regelmedikation vollständig erheben und OP-Relevanz prüfen");
  if (EXPECTATION === "high_expectation")
    todos.push("Erwartungshaltung aktiv kalibrieren");
  if (EXPECTATION === "open")
    todos.push("Patient ist offen für ärztliche Empfehlung");

  if (todos.length === 0)
    todos.push("Reguläres Beratungsgespräch ohne besondere Vorbereitung");

  return {
    medicalDecision,
    trafficLight,
    suspectedProcedure,
    motivationText,
    timingText: TIMING_MAP[TIMING],
    smokingText: SMOKING_MAP[SMOKING],
    conditionsText: CONDITIONS_MAP[CONDITIONS],
    medicationText: MEDICATION_MAP[MEDICATION],
    availabilityText: AVAILABILITY_MAP[AVAILABILITY],
    expectationAssessment,
    priority,
    leadQuality,
    noShowRisk,
    todos,
  };
}

export async function POST(req: Request) {
  try {
    const { answers, intent } = await req.json();
    const evaluation = evaluateQualification(answers);

    const emailText = `
Interne Vorab-Bewertung – Bela Forma

Ärztliche Ersteinschätzung:
→ ${evaluation.medicalDecision}

Risikoeinschätzung:
${evaluation.trafficLight}

Verdachts-Eingriff:
- ${evaluation.suspectedProcedure}

Motivation:
- ${evaluation.motivationText}

Zeitlicher Horizont:
- ${evaluation.timingText}

Risikoprofil:
- Rauchen: ${evaluation.smokingText}
- Vorerkrankungen: ${evaluation.conditionsText}
- Medikation: ${evaluation.medicationText}

Bevorzugte telefonische Erreichbarkeit:
- ${evaluation.availabilityText}

Erwartungshaltung:
- ${evaluation.expectationAssessment}

Priorität:
- ${evaluation.priority}

Lead-Qualität:
- ${evaluation.leadQuality}

No-Show-Risiko:
- ${evaluation.noShowRisk}

Konkrete Team-To-Dos (Vorbereitung Ersttermin):
${evaluation.todos.map((t) => `- ${t}`).join("\n")}

Anfrage-Typ:
- ${intent === "appointment" ? "Terminvereinbarung (Kalender)" : "Telefonische Kontaktaufnahme"}

Automatisch generiert – nicht patientensichtbar.
`;

    await resend.emails.send({
      from: process.env.MAIL_FROM as string,
      to: process.env.MAIL_TO as string,
      subject: "Interne Vorab-Bewertung – Bela Forma",
      text: emailText,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
