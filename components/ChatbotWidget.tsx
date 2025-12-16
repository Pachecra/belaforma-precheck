"use client";

import { useState, useMemo } from "react";
import {
  FLOW_CONFIG,
  NEXT_STEP,
  type FlowStep,
  type FlowOption,
} from "../chatbot/flow";

type Answers = Partial<Record<FlowStep, string>>;

// ✅ RICHTIGE TERMINSEITE
const CALENDAR_URL =
  "https://belaforma.de/jetzt-persoenlichen-beratungstermin-vereinbaren/";

export default function ChatbotWidget() {
  const [step, setStep] = useState<FlowStep>("INTRO");
  const [answers, setAnswers] = useState<Answers>({});
  const [transitioning, setTransitioning] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // ✅ NEU: Bestätigungsnachricht für Callback
  const [finalMessage, setFinalMessage] = useState<string | null>(null);

  const current = useMemo(() => FLOW_CONFIG[step], [step]);

  function handleSelect(option: FlowOption) {
    if (transitioning) return;

    setTransitioning(true);

    setAnswers((prev) => ({
      ...prev,
      [step]: option.value,
    }));

    const next = NEXT_STEP[step];

    setTimeout(() => {
      setStep(next);
      setTransitioning(false);
    }, 250);
  }

  async function handleRequest(type: "appointment" | "callback") {
    if (submitted) return;
    setSubmitted(true);

    await fetch("/api/qualification", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        answers,
        intent: type,
      }),
    });

    if (type === "appointment") {
      window.open(CALENDAR_URL, "_blank");
    }

    // ✅ NEU: Sichtbare Bestätigung für telefonische Kontaktaufnahme
    if (type === "callback") {
      setFinalMessage(
        "Vielen Dank. Ihr Wunsch nach telefonischer Kontaktaufnahme wurde an die Praxis übermittelt. Das Team meldet sich zeitnah bei Ihnen."
      );
    }
  }

  return (
    <div className="fixed bottom-6 right-6 w-[360px] rounded-2xl bg-[#f6efe6] shadow-2xl">
      <div className="px-5 py-4 border-b border-black/10">
        <p className="text-sm font-semibold text-black">
          Bela Forma – Digitale Vorab-Qualifizierung
        </p>
      </div>

      <div className="px-5 py-6">
        <p
          className={`mb-6 text-[15px] leading-relaxed text-black transition-opacity duration-200 ${
            transitioning ? "opacity-0" : "opacity-100"
          }`}
        >
          {current.question}
        </p>

        <div className="space-y-3">
          {current.options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleSelect(opt)}
              disabled={transitioning}
              className="w-full rounded-xl bg-[#c8a86d] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#b8985f] active:scale-[0.98]"
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {step === "END" && !finalMessage && (
        <div className="px-5 pb-5 pt-2 space-y-3">
          <button
            onClick={() => handleRequest("appointment")}
            className="w-full rounded-xl bg-[#c8a86d] px-4 py-3 text-sm font-medium text-white hover:bg-[#b8985f]"
          >
            Termin vereinbaren
          </button>

          <button
            onClick={() => handleRequest("callback")}
            className="w-full rounded-xl border border-black/20 bg-white px-4 py-3 text-sm font-medium text-black hover:bg-black/5"
          >
            Telefonische Kontaktaufnahme wünschen
          </button>
        </div>
      )}

      {/* ✅ NEU: Abschluss-Feedback nach Callback */}
      {finalMessage && (
        <div className="px-5 pb-5">
          <p className="rounded-xl bg-white px-4 py-3 text-sm text-black border border-black/10">
            {finalMessage}
          </p>
        </div>
      )}
    </div>
  );
}
