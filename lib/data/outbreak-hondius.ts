/**
 * MV Hondius cruise-ship hantavirus (Andes virus) outbreak — April–July 2026
 *
 * Curated record of the outbreak as it appeared in WHO / CDC / ECDC /
 * PAHO / Africa CDC bulletins and verified media reporting. Each event
 * carries its source link.
 *
 * Status: CONCLUDED. WHO declared the outbreak over on 2 July 2026
 * (Disease Outbreak News DON611). Last reviewed against WHO and CDC
 * sources on 11 December 2026.
 */

export interface TimelineEvent {
  date: string; // ISO YYYY-MM-DD
  /** Compact label shown in the timeline rail. */
  label: string;
  /** Full description, 1–3 sentences. */
  description: string;
  /** Source citation: org name + URL */
  source: { org: string; url: string };
  /** Optional severity marker. "resolved" marks end-of-outbreak milestones. */
  severity?: "info" | "alert" | "critical" | "resolved";
}

export interface OutbreakCountry {
  iso: string;
  name: string;
  /** What this country's documented involvement in the outbreak was. */
  involvement: "death" | "case" | "monitoring";
  notes: string;
}

/** Final outcome of the outbreak, per WHO's closing bulletin (DON611). */
export const HONDIUS_OUTCOME = {
  status: "concluded" as const,
  totalCases: 13,
  confirmedCases: 12,
  probableCases: 1,
  deaths: 3,
  confirmedDeaths: 2,
  probableDeaths: 1,
  lastNewCase: "2026-05-25",
  cdcResponseEnded: "2026-06-24",
  declaredOver: "2026-07-02",
  contactCountries: 33,
  source: {
    org: "WHO Disease Outbreak News (DON611)",
    url: "https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON611",
  },
  lastReviewed: "2026-12-11",
};

export const HONDIUS_TIMELINE: TimelineEvent[] = [
  {
    date: "2026-04-01",
    label: "Voyage departs",
    description:
      "Passengers board the MV Hondius, a polar expedition cruise ship, which departs Ushuaia, Argentina on a South Atlantic voyage. CDC investigators later concluded that the first case most likely caught the virus on land in Argentina before boarding.",
    source: {
      org: "U.S. CDC, Emerging Infectious Diseases",
      url: "https://wwwnc.cdc.gov/eid/article/32/10/26-0908_article",
    },
    severity: "info",
  },
  {
    date: "2026-04-06",
    label: "First passenger falls ill",
    description:
      "A 70-year-old Dutch passenger falls ill on board with fever, headache and mild diarrhoea, according to WHO's first bulletin on the cluster. WHO's later risk assessment dates his first mild symptoms to 3 April, worsening on 6 April.",
    source: {
      org: "World Health Organization (DON599)",
      url: "https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON599",
    },
    severity: "alert",
  },
  {
    date: "2026-04-11",
    label: "First death, at sea",
    description:
      "The first patient develops breathing difficulties and dies on board. Hantavirus is not suspected at the time, and no samples are taken.",
    source: {
      org: "World Health Organization (DON599)",
      url: "https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON599",
    },
    severity: "critical",
  },
  {
    date: "2026-04-26",
    label: "Second death, in Johannesburg",
    description:
      "The first patient's wife, who also had symptoms, leaves the ship at Saint Helena. She becomes seriously ill on a flight to Johannesburg on 25 April and dies the next day. South Africa's National Institute for Communicable Diseases confirms hantavirus.",
    source: {
      org: "WHO Director-General media briefing, 7 May 2026",
      url: "https://www.who.int/news-room/speeches/item/who-director-general-s-opening-remarks-at-the-media-briefing---7-may-2026",
    },
    severity: "critical",
  },
  {
    date: "2026-05-02",
    label: "WHO notified · third death",
    description:
      "WHO is notified of a cluster of severe respiratory illness among the ship's passengers and crew. The same day an 80-year-old German passenger dies on board, the outbreak's third and final death.",
    source: {
      org: "World Health Organization rapid risk assessment",
      url: "https://www.who.int/docs/default-source/coronaviruse/situation-reports/who-rapid-risk-assessment-hantavirus-outbreak-caused-by-andes-virus--global-v.2.pdf?sfvrsn=6d2472f1_4",
    },
    severity: "critical",
  },
  {
    date: "2026-05-06",
    label: "Africa CDC statement",
    description:
      "Africa CDC issues a public statement on the multi-country cluster, coordinating with Saint Helena and South African public-health authorities on contact tracing of onward-traveling passengers.",
    source: {
      org: "Africa CDC",
      url: "https://africacdc.org/news-item/statement-on-multi-country-hantavirus-cluster-associated-with-cruise-ship-travel/",
    },
    severity: "alert",
  },
  {
    date: "2026-05-07",
    label: "WHO confirms cluster",
    description:
      "WHO confirms five hantavirus cases in the multi-country cluster linked to the MV Hondius and warns more cases may emerge given an incubation window of up to six weeks. ECDC publishes a Rapid Risk Assessment the same day.",
    source: {
      org: "World Health Organization",
      url: "https://www.who.int/emergencies/disease-outbreak-news",
    },
    severity: "alert",
  },
  {
    date: "2026-05-07",
    label: "CDC issues statement",
    description:
      "The U.S. CDC publishes a public statement on the situation, confirming the agency is monitoring U.S. travelers who were aboard the vessel.",
    source: {
      org: "U.S. CDC Newsroom",
      url: "https://tools.cdc.gov/api/v2/resources/media/132608.rss",
    },
    severity: "alert",
  },
  {
    date: "2026-05-08",
    label: "CDC Health Advisory (HAN 528)",
    description:
      "CDC issues a Health Alert Network advisory to U.S. clinicians and health departments on the multi-country cluster, covering how to identify possible cases, testing, and laboratory safety.",
    source: {
      org: "U.S. CDC HAN 528",
      url: "https://www.cdc.gov/han/php/notices/han00528.html",
    },
    severity: "alert",
  },
  {
    date: "2026-05-08",
    label: "Multi-state US monitoring",
    description:
      "Five U.S. states begin actively monitoring passengers who travelled home. The U.K. identifies a new suspected case as the ship prepares to dock in Tenerife.",
    source: {
      org: "U.S. CDC / state health departments",
      url: "https://www.cdc.gov/hantavirus/",
    },
    severity: "alert",
  },
  {
    date: "2026-05-10",
    label: "Ship arrives at Tenerife",
    description:
      "MV Hondius arrives at the port of Granadilla, Tenerife, Canary Islands. Passengers and crew begin a controlled disembarkation under Spanish public-health supervision; symptomatic patients are medically evacuated to their countries of origin.",
    source: {
      org: "ECDC",
      url: "https://www.ecdc.europa.eu/en/news-events/andes-hantavirus-outbreak-ecdc-continues-working-frontline-support-eu-member-states",
    },
    severity: "alert",
  },
  {
    date: "2026-05-11",
    label: "ECDC response activated",
    description:
      "ECDC announces it continues working on the frontline to support EU Member States in the Andes hantavirus outbreak response, including clinical guidance and laboratory confirmation pathways.",
    source: {
      org: "ECDC News",
      url: "https://www.ecdc.europa.eu/en/news-events/andes-hantavirus-outbreak-ecdc-continues-working-frontline-support-eu-member-states",
    },
    severity: "info",
  },
  {
    date: "2026-05-11",
    label: "PAHO Q&A briefing",
    description:
      "PAHO holds a public question-and-answer session on hantavirus following the cruise-ship outbreak, addressing transmission and clinical presentation for the regional response.",
    source: {
      org: "PAHO",
      url: "https://www.paho.org/es/noticias/11-5-2026-ops-realizo-sesion-preguntas-respuestas-sobre-hantavirus-tras-brote-crucero",
    },
    severity: "info",
  },
  {
    date: "2026-05-12",
    label: "Cases rise to 11",
    description:
      "Cases linked to the cluster rise to 11 as a Spanish passenger falls ill following disembarkation. 18 U.S. travelers exposed aboard the vessel are taken to a federal quarantine facility in Nebraska for monitoring. None of the U.S. travelers went on to develop hantavirus disease, according to CDC.",
    source: {
      org: "Multiple — see live news feed",
      url: "https://hantavirustracking.org/#news",
    },
    severity: "critical",
  },
  {
    date: "2026-05-18",
    label: "CDC Health Update (HAN 529)",
    description:
      "CDC issues a Health Alert Network update telling clinicians and health departments how to get testing and expert advice for Andes virus and other hantaviruses.",
    source: {
      org: "U.S. CDC HAN 529",
      url: "https://www.cdc.gov/han/php/notices/han00529.html",
    },
    severity: "info",
  },
  {
    date: "2026-05-25",
    label: "Last new case reported",
    description:
      "The last new case linked to the ship is reported. No further cases are reported after this date.",
    source: {
      org: "WHO Director-General media briefing, 2 July 2026",
      url: "https://www.who.int/news-room/speeches/item/who-director-general-s-opening-remarks-at-the-media-briefing---2-july-2026",
    },
    severity: "alert",
  },
  {
    date: "2026-05-27",
    label: "WHO count reaches 13",
    description:
      "WHO reports 13 cases (11 confirmed, 2 probable), including 3 deaths. The three newest confirmed cases are one each from Canada, the Netherlands and Spain. Every case is someone who travelled on the ship.",
    source: {
      org: "World Health Organization (DON604)",
      url: "https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON604",
    },
    severity: "alert",
  },
  {
    date: "2026-06-24",
    label: "CDC ends its response",
    description:
      "CDC formally ends its hantavirus response. Every U.S. resident exposed on the ship completed 42 days of monitoring, and none developed hantavirus disease.",
    source: {
      org: "U.S. CDC",
      url: "https://www.cdc.gov/media/releases/2026/transcript-update-on-cdcs-hantavirus-response-6-24-26.html",
    },
    severity: "resolved",
  },
  {
    date: "2026-07-02",
    label: "WHO declares outbreak over",
    description:
      "The last close contact finishes a 42-day quarantine and tests negative, and WHO declares the outbreak over. Final count: 13 cases (12 laboratory-confirmed, 1 probable), including 3 deaths. Contacts were traced in 33 countries and territories.",
    source: {
      org: "World Health Organization (DON611)",
      url: "https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON611",
    },
    severity: "resolved",
  },
];

/**
 * Countries with a documented role in the outbreak. Deliberately carries
 * no per-country case counts: WHO's closing bulletin gives global totals
 * only, and earlier bulletins counted some cases by nationality and others
 * by the country that treated them, so per-country numbers do not
 * reconcile with the final count of 13. Use HONDIUS_OUTCOME for totals.
 */
export const HONDIUS_COUNTRIES: OutbreakCountry[] = [
  {
    iso: "NLD",
    name: "Netherlands",
    involvement: "death",
    notes:
      "The first patient, a 70-year-old Dutch man, died on board on 11 April. The ship's doctor, also Dutch, was evacuated to the Netherlands on 6 May, and WHO reported a further confirmed case from the Netherlands in late May.",
  },
  {
    iso: "ZAF",
    name: "South Africa",
    involvement: "death",
    notes:
      "The first patient's wife left the ship at Saint Helena, fell ill on a flight to Johannesburg and died there on 26 April. South Africa's NICD confirmed hantavirus.",
  },
  {
    iso: "DEU",
    name: "Germany",
    involvement: "death",
    notes: "An 80-year-old German passenger died on board on 2 May.",
  },
  {
    iso: "GBR",
    name: "United Kingdom",
    involvement: "case",
    notes: "Two British passengers were among the early confirmed cases.",
  },
  {
    iso: "CHE",
    name: "Switzerland",
    involvement: "case",
    notes: "A Swiss passenger developed symptoms on 1 May after returning home.",
  },
  {
    iso: "ESP",
    name: "Spain",
    involvement: "case",
    notes:
      "One passenger tested positive on arrival after repatriation; WHO reported a further confirmed case from Spain in late May.",
  },
  {
    iso: "FRA",
    name: "France",
    involvement: "case",
    notes:
      "A passenger developed symptoms on the repatriation flight and was treated in intensive care in Paris.",
  },
  {
    iso: "CAN",
    name: "Canada",
    involvement: "case",
    notes: "WHO reported a confirmed case from Canada in late May.",
  },
  {
    iso: "USA",
    name: "United States",
    involvement: "monitoring",
    notes:
      "No U.S. cases. Every U.S. resident exposed on the ship completed 42 days of monitoring; CDC ended its response on 24 June.",
  },
];

export const HONDIUS_FACTS = {
  vessel: "MV Hondius",
  vesselType: "Polar expedition cruise ship",
  departurePort: "Ushuaia, Argentina",
  departureDate: "2026-04-01",
  arrivalPort: "Granadilla, Tenerife, Canary Islands",
  arrivalDate: "2026-05-10",
  passengersAboard: "≈170 passengers and crew",
  virus: "Andes virus (confirmed by WHO, 6 May 2026)",
  incubationPeriod: "1 – 6 weeks (typical 2 – 4 weeks)",
};
