"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CHATBOT_CONFIG } from "../chatbot/config";
import { FAQS, FAQ } from "../chatbot/data";

type Message = {
  sender: "bot" | "user";
  text: string;
};

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: "bot", text: CHATBOT_CONFIG.welcome },
  ]);
  const [input, setInput] = useState("");

  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

 const sendMessage = () => {
  if (!input.trim()) return;

  const userMessage = input.toLowerCase();

const normalized = userMessage.toLowerCase();

const match = FAQS.find((faq) => {
  // 1. Keywords müssen passen
  const keywordMatch = faq.keywords.some((k) =>
    normalized.includes(k)
  );

  if (!keywordMatch) return false;

  // 2. Intent-spezifische Trigger
  if (faq.intent === "costs") {
    return normalized.includes("kost") || normalized.includes("preis");
  }

  if (faq.intent === "risks") {
    return normalized.includes("risiko") || normalized.includes("gefähr");
  }

  if (faq.intent === "durability") {
    return (
      normalized.includes("wie lange") ||
      normalized.includes("halt")
    );
  }

  if (faq.intent === "suitability") {
    return (
      normalized.includes("sinn") ||
      normalized.includes("geeignet") ||
      normalized.includes("für mich")
    );
  }

  if (faq.intent === "definition") {
    return (
      normalized.startsWith("was ist") ||
      normalized.startsWith("was bedeutet")
    );
  }

  // Fallback: allgemeines Match
  return true;
});

  setMessages((prev) => [
    ...prev,
    { sender: "user", text: input },
    {
      sender: "bot",
      text: match
        ? match.answer +
          (match.medicalSafe
            ? "\n\nHinweis: Diese Information ersetzt kein ärztliches Beratungsgespräch."
            : "")
        : "Gerne gebe ich Ihnen eine erste allgemeine Orientierung. Für eine individuelle medizinische Einschätzung ist ein persönliches Gespräch erforderlich.",
    },
  ]);

  setInput("");
};


  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="rounded-full bg-bela-primary px-5 py-3 text-white shadow-soft"
      >
        {open ? "Schließen" : "Beratung starten"}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mt-4 flex h-[520px] w-[360px] flex-col overflow-hidden rounded-2xl bg-bela-panel shadow-soft"
          >
            {/* Header */}
            <div className="border-b px-4 py-3">
              <p className="text-sm font-semibold text-bela-text">
                {CHATBOT_CONFIG.title}
              </p>
              <p className="text-xs text-bela-muted">
                Digitale Erstberatung
              </p>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-bela-bg px-4 py-4 text-sm">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-xl px-4 py-2 ${
                    msg.sender === "user"
                      ? "ml-auto bg-bela-primary text-white"
                      : "bg-white text-bela-text shadow"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Input */}
            <div className="border-t bg-white px-3 py-3">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                  placeholder="Ihre Frage..."
                  className="flex-1 rounded-full border px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-bela-primary"
                />
                <button
                  onClick={sendMessage}
                  className="rounded-full bg-bela-primary px-4 py-2 text-sm text-white"
                >
                  Senden
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] text-bela-muted">
                {CHATBOT_CONFIG.disclaimer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
