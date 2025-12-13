// ================================
// FAQ TYPE
// ================================
export type FAQ = {
  keywords: string[]; // relevante Suchbegriffe
  intent: "definition" | "suitability" | "costs" | "risks" | "durability" | "appointment" | "info";
  answer: string;
  cta?: boolean;
  medicalSafe?: boolean;
};

// ================================
// FAQ DATEN
// ================================
export const FAQS: FAQ[] = [

  // ----------------------------
  // ALLGEMEINE INFORMATIONEN
  // ----------------------------
  {
    keywords: ["behandlung", "angebot", "leistungen"],
    intent: "info",
    answer:
      "In unserer Praxis werden ästhetisch-chirurgische Behandlungen ausschließlich nach individueller medizinischer Indikation durchgeführt. Das Leistungsspektrum umfasst Eingriffe im Bereich Gesicht, Brust und Körper.",
    medicalSafe: true,
  },

  // ----------------------------
  // FACELIFT – DEFINITION
  // ----------------------------
  {
    keywords: ["facelift", "gesichtsstraffung"],
    intent: "definition",
    answer:
      "Ein Facelift ist ein chirurgischer Eingriff zur Straffung abgesunkener Gesichts- und Halsregionen. Ziel ist ein natürlich verjüngtes Erscheinungsbild unter Erhalt der individuellen Gesichtszüge.",
    medicalSafe: true,
  },

  // ----------------------------
  // FACELIFT – SINNHAFTIGKEIT
  // ----------------------------
  {
    keywords: ["facelift", "sinnvoll", "geeignet"],
    intent: "suitability",
    answer:
      "Ob ein Facelift medizinisch sinnvoll ist, hängt von Faktoren wie Hautbeschaffenheit, Gewebestruktur, Alter sowie Ihren persönlichen Erwartungen ab. Diese Beurteilung erfolgt ausschließlich im Rahmen eines persönlichen ärztlichen Beratungsgesprächs nach Untersuchung.",
    medicalSafe: true,
  },

  // ----------------------------
  // FACELIFT – KOSTEN
  // ----------------------------
  {
    keywords: ["facelift", "kosten", "preis"],
    intent: "costs",
    answer:
      "Die Kosten für ein Facelift lassen sich nicht pauschal angeben, da Umfang und Technik individuell variieren. Eine transparente Kostenaufklärung erfolgt im Rahmen eines persönlichen Beratungsgesprächs.",
    cta: true,
    medicalSafe: true,
  },

  // ----------------------------
  // FACELIFT – RISIKEN
  // ----------------------------
  {
    keywords: ["facelift", "risiken", "gefährlich"],
    intent: "risks",
    answer:
      "Wie bei jedem operativen Eingriff sind auch mit einem Facelift Risiken verbunden. Art und mögliche Komplikationen werden im Rahmen des ärztlichen Aufklärungsgesprächs individuell erläutert.",
    medicalSafe: true,
  },

  // ----------------------------
  // FACELIFT – HALTBARKEIT
  // ----------------------------
  {
    keywords: ["facelift", "wie lange", "haltbarkeit"],
    intent: "durability",
    answer:
      "Das Ergebnis eines Facelifts ist langfristig, unterliegt jedoch natürlichen Alterungsprozessen. Faktoren wie Hautqualität, Lebensstil und genetische Veranlagung beeinflussen die Dauer des Ergebnisses.",
    medicalSafe: true,
  },

  // ----------------------------
  // TERMIN / BERATUNG
  // ----------------------------
  {
    keywords: ["termin", "beratung", "gespräch"],
    intent: "appointment",
    answer:
      "Ein persönliches ärztliches Beratungsgespräch ist der erste Schritt. Gerne informieren wir Sie über den Ablauf und unterstützen Sie bei der Terminvereinbarung.",
    cta: true,
    medicalSafe: true,
  },
];

// ================================
// QUICK REPLIES (OPTIONAL)
// ================================
export const QUICK_REPLIES: string[] = [
  "Was ist ein Facelift?",
  "Ist ein Facelift für mich sinnvoll?",
  "Was kostet ein Facelift?",
  "Ist ein Facelift gefährlich?",
  "Wie lange hält ein Facelift?",
  "Wie vereinbare ich einen Beratungstermin?",
];
