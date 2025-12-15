// app/chatbot/flow.ts

export type FlowStep =
  | "INTRO"
  | "AREA"
  | "MOTIVATION"
  | "TIMING"
  | "SMOKING"
  | "CONDITIONS"
  | "MEDICATION"
  | "EXPECTATION"
  | "AVAILABILITY"
  | "END";

export type FlowOption = {
  label: string;
  value: string;
};

export const FLOW_CONFIG: Record<
  FlowStep,
  { question: string; options: FlowOption[] }
> = {
  INTRO: {
    question:
      "Diese kurze Vorab-Qualifizierung hilft uns, Ihr Beratungsgespräch optimal vorzubereiten.",
    options: [{ label: "Start", value: "start" }],
  },

  AREA: {
    question: "Welcher Bereich interessiert Sie primär?",
    options: [
      { label: "Gesicht", value: "face" },
      { label: "Brust", value: "breast" },
      { label: "Körper", value: "body" },
      { label: "Minimal-invasiv", value: "minimally_invasive" },
    ],
  },

  MOTIVATION: {
    question: "Was ist Ihr Hauptanliegen?",
    options: [
      { label: "Natürlich frischer wirken", value: "natural" },
      { label: "Deutliche sichtbare Veränderung", value: "change" },
      { label: "Funktionelle Verbesserung", value: "functional" },
      { label: "Ich bin unsicher und möchte Beratung", value: "unsure" },
    ],
  },

  TIMING: {
    question: "Wann denken Sie realistisch über einen Eingriff nach?",
    options: [
      { label: "In den nächsten 4–6 Wochen", value: "soon" },
      { label: "In 2–3 Monaten", value: "medium" },
      { label: "Später / noch unentschlossen", value: "later" },
    ],
  },

  SMOKING: {
    question: "Rauchen Sie aktuell?",
    options: [
      { label: "Nein", value: "no" },
      { label: "Ja, gelegentlich", value: "occasionally" },
      { label: "Ja, regelmäßig", value: "regularly" },
    ],
  },

  CONDITIONS: {
    question: "Gibt es relevante Vorerkrankungen?",
    options: [
      { label: "Nein", value: "none" },
      { label: "Ja", value: "yes" },
      { label: "Unsicher", value: "unknown" },
    ],
  },

  MEDICATION: {
    question: "Nehmen Sie regelmäßig Medikamente ein?",
    options: [
      { label: "Nein", value: "no" },
      { label: "Ja", value: "yes" },
      { label: "Möchte ich im Gespräch klären", value: "clarify" },
    ],
  },

  EXPECTATION: {
    question: "Welcher Satz passt eher zu Ihnen?",
    options: [
      {
        label: "Ich möchte frischer aussehen, ohne dass es auffällt",
        value: "realistic",
      },
      {
        label: "Ich erwarte eine klar sichtbare Veränderung",
        value: "high_expectation",
      },
      {
        label: "Ich bin unsicher und wünsche eine ehrliche Einschätzung",
        value: "open",
      },
    ],
  },

  AVAILABILITY: {
    question:
      "Wann sind Sie für eine telefonische Kontaktaufnahme durch unser Praxisteam am besten erreichbar?",
    options: [
      { label: "Vormittags", value: "morning" },
      { label: "Nachmittags", value: "afternoon" },
      { label: "Abends", value: "evening" },
    ],
  },

  END: {
    question:
      "Vielen Dank. Im nächsten Schritt können Sie einen Termin vereinbaren oder eine telefonische Kontaktaufnahme wünschen.",
    options: [],
  },
};

export const NEXT_STEP: Record<FlowStep, FlowStep> = {
  INTRO: "AREA",
  AREA: "MOTIVATION",
  MOTIVATION: "TIMING",
  TIMING: "SMOKING",
  SMOKING: "CONDITIONS",
  CONDITIONS: "MEDICATION",
  MEDICATION: "EXPECTATION",
  EXPECTATION: "AVAILABILITY",
  AVAILABILITY: "END",
  END: "END",
};
