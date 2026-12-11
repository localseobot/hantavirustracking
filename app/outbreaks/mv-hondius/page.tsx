import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  HONDIUS_TIMELINE,
  HONDIUS_COUNTRIES,
  HONDIUS_FACTS,
  HONDIUS_OUTCOME,
} from "@/lib/data/outbreak-hondius";
import { ORG_ID, SITE_NAME, SITE_URL, openGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title:
    "MV Hondius hantavirus outbreak (concluded) — full timeline · Hantavirus Tracking",
  description:
    "Source-linked record of the 2026 MV Hondius cruise-ship Andes hantavirus outbreak, declared over by WHO on 2 July 2026. Final toll: 13 cases (12 confirmed, 1 probable) and 3 deaths.",
  alternates: {
    canonical: "https://hantavirustracking.org/outbreaks/mv-hondius",
  },
  openGraph: openGraph({
    title: "MV Hondius hantavirus outbreak (concluded) — full timeline",
    description:
      "The 2026 MV Hondius cruise-ship hantavirus outbreak, declared over by WHO on 2 July 2026: 13 cases, 3 deaths.",
    url: `${SITE_URL}/outbreaks/mv-hondius`,
    type: "article",
  }),
};

/** "2026-07-02" → "2 July 2026" */
function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const INVOLVEMENT_LABEL: Record<
  (typeof HONDIUS_COUNTRIES)[number]["involvement"],
  string
> = {
  death: "death reported",
  case: "case reported",
  monitoring: "contacts monitored",
};

const SEV_COLOR: Record<NonNullable<typeof HONDIUS_TIMELINE[number]["severity"]>, string> = {
  info: "#60a5fa",
  alert: "#fbbf24",
  critical: "#ef4444",
  resolved: "#34d399",
};

export default function HondiusPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: "MV Hondius hantavirus outbreak (concluded) — full timeline",
    datePublished: HONDIUS_TIMELINE[0].date,
    dateModified: HONDIUS_OUTCOME.lastReviewed,
    author: { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME },
    publisher: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      url: SITE_URL,
    },
    about: {
      "@type": "MedicalCondition",
      name: "Hantavirus disease",
      code: {
        "@type": "MedicalCode",
        codingSystem: "ICD-10",
        codeValue: "A98.5",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <section className="border-b border-white/[0.07]">
        <div className="mx-auto max-w-5xl px-4 md:px-6 pt-10 md:pt-14 pb-8">
          <div className="text-[11px] font-mono text-[#4a6080] mb-3">
            <Link href="/" className="hover:text-[#f0f4ff]">
              Home
            </Link>
            <span className="mx-2 text-[#2a3a55]">/</span>
            <span className="text-[#8ea4c8]">Outbreaks · MV Hondius</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#34d399]/40 bg-[#34d399]/10">
              <span
                className="inline-block w-1.5 h-1.5 rounded-full bg-[#34d399]"
                aria-hidden
              />
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#6ee7b7]">
                Outbreak over · declared {formatDate(HONDIUS_OUTCOME.declaredOver)}
              </span>
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#8ea4c8]">
              Sources: WHO · CDC · ECDC · PAHO · Africa CDC
            </span>
          </div>

          <h1 className="font-syne text-4xl md:text-5xl font-bold tracking-tight text-[#f0f4ff]">
            MV Hondius hantavirus outbreak.
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-[#8ea4c8] leading-relaxed">
            A multi-country Andes hantavirus outbreak linked to the
            polar-expedition cruise ship <strong>MV Hondius</strong>, which
            left Ushuaia, Argentina on {formatDate(HONDIUS_FACTS.departureDate)}.
            The last new case was reported on{" "}
            {formatDate(HONDIUS_OUTCOME.lastNewCase)}, and WHO declared the
            outbreak over on {formatDate(HONDIUS_OUTCOME.declaredOver)}, after
            the last close contact finished a 42-day quarantine. This page is a
            chronological, source-linked record of the outbreak.
          </p>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <Stat
              label="Total cases"
              value={HONDIUS_OUTCOME.totalCases.toString()}
              detail={`${HONDIUS_OUTCOME.confirmedCases} confirmed · ${HONDIUS_OUTCOME.probableCases} probable`}
              accent="#fca5a5"
            />
            <Stat
              label="Deaths"
              value={HONDIUS_OUTCOME.deaths.toString()}
              accent="#f87171"
            />
            <Stat
              label="Last new case"
              value={formatDate(HONDIUS_OUTCOME.lastNewCase)}
              accent="#fbbf24"
              small
            />
            <Stat
              label="Declared over (WHO)"
              value={formatDate(HONDIUS_OUTCOME.declaredOver)}
              accent="#34d399"
              small
            />
          </div>
          <p className="mt-3 text-[11px] font-mono text-[#4a6080]">
            Final figures from{" "}
            <a
              href={HONDIUS_OUTCOME.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f0f4ff] underline-offset-2 hover:underline"
            >
              {HONDIUS_OUTCOME.source.org} ↗
            </a>
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 md:px-6 py-10 md:py-14 space-y-12">
        {/* Outbreak facts */}
        <section className="rounded-xl border border-white/[0.07] bg-[#0e1628]/60 p-5 md:p-6">
          <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#fbbf24] mb-3">
            Voyage facts
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
            <Fact term="Vessel" value={HONDIUS_FACTS.vessel} />
            <Fact term="Type" value={HONDIUS_FACTS.vesselType} />
            <Fact
              term="Departed"
              value={`${HONDIUS_FACTS.departurePort} · ${formatDate(HONDIUS_FACTS.departureDate)}`}
            />
            <Fact
              term="Arrived"
              value={`${HONDIUS_FACTS.arrivalPort} · ${formatDate(HONDIUS_FACTS.arrivalDate)}`}
            />
            <Fact term="Aboard" value={HONDIUS_FACTS.passengersAboard} />
            <Fact term="Virus" value={HONDIUS_FACTS.virus} />
            <Fact
              term="Incubation period"
              value={HONDIUS_FACTS.incubationPeriod}
            />
          </dl>
        </section>

        {/* Country breakdown */}
        <section>
          <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#fca5a5] mb-2">
            Countries involved
          </div>
          <h2 className="font-syne text-2xl font-bold text-[#f0f4ff] mb-4">
            Where cases and deaths were reported
          </h2>
          <p className="text-sm text-[#8ea4c8] mb-4 max-w-3xl">
            WHO&apos;s final bulletin gives global totals only:{" "}
            {HONDIUS_OUTCOME.totalCases} cases ({HONDIUS_OUTCOME.confirmedCases}{" "}
            laboratory-confirmed, {HONDIUS_OUTCOME.probableCases} probable) and{" "}
            {HONDIUS_OUTCOME.deaths} deaths, all among people who travelled on
            the ship, with contacts traced in {HONDIUS_OUTCOME.contactCountries}{" "}
            countries and territories. Earlier bulletins counted some cases by
            nationality and others by the country that treated them, so we have
            not been able to verify a final per-country split. The list below
            shows each country&apos;s documented role instead of per-country
            counts. These passengers and crew are tracked separately from the
            global surveillance dataset on the homepage globe.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {HONDIUS_COUNTRIES.map((c) => (
              <div
                key={c.iso}
                className="rounded-lg border border-white/[0.07] bg-[#0e1628]/60 p-4"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <Link
                    href={`/c/${c.iso.toLowerCase()}`}
                    className="font-semibold text-[#f0f4ff] hover:text-[#fca5a5]"
                  >
                    {c.name}
                  </Link>
                  <span
                    className={`text-[10px] font-mono uppercase tracking-[0.14em] px-1.5 py-0.5 rounded-full border ${
                      c.involvement === "death"
                        ? "bg-[#ef4444]/15 text-[#fca5a5] border-[#ef4444]/30"
                        : c.involvement === "case"
                          ? "bg-[#fbbf24]/15 text-[#fbbf24] border-[#fbbf24]/30"
                          : "bg-[#60a5fa]/15 text-[#93c5fd] border-[#60a5fa]/30"
                    }`}
                  >
                    {INVOLVEMENT_LABEL[c.involvement]}
                  </span>
                </div>
                <p className="mt-2 text-[12.5px] text-[#8ea4c8] leading-relaxed">
                  {c.notes}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section>
          <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#fbbf24] mb-2">
            Day-by-day timeline
          </div>
          <h2 className="font-syne text-2xl font-bold text-[#f0f4ff] mb-4">
            The outbreak, in chronological order
          </h2>

          <ol className="relative border-l-2 border-white/[0.08] ml-2 space-y-6 pl-6">
            {HONDIUS_TIMELINE.map((ev, i) => {
              const sevColor = ev.severity
                ? SEV_COLOR[ev.severity]
                : "#60a5fa";
              return (
                <li key={i} className="relative">
                  <span
                    className="absolute -left-[33px] top-1.5 w-4 h-4 rounded-full border-2 border-[#080d1a]"
                    style={{
                      background: sevColor,
                      boxShadow: `0 0 12px ${sevColor}88`,
                    }}
                  />
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <span
                      className="text-[10px] font-mono uppercase tracking-[0.16em]"
                      style={{ color: sevColor }}
                    >
                      {ev.date}
                    </span>
                    <span className="font-syne text-lg font-bold text-[#f0f4ff]">
                      {ev.label}
                    </span>
                    {ev.severity && (
                      <span
                        className="text-[9px] font-mono uppercase tracking-[0.14em] px-1.5 py-0.5 rounded-full"
                        style={{
                          background: `${sevColor}22`,
                          color: sevColor,
                          border: `1px solid ${sevColor}55`,
                        }}
                      >
                        {ev.severity}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-[#cfd8e8] leading-relaxed max-w-3xl">
                    {ev.description}
                  </p>
                  <a
                    href={ev.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-block text-[11px] font-mono text-[#8ea4c8] hover:text-[#c4b5fd] underline-offset-2 hover:underline"
                  >
                    {ev.source.org} ↗
                  </a>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Outbreak concluded */}
        <section className="rounded-xl border border-[#34d399]/20 bg-[#34d399]/5 p-5">
          <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#34d399] mb-2">
            Outbreak concluded
          </div>
          <h3 className="font-syne text-lg font-bold text-[#f0f4ff]">
            No new cases since {formatDate(HONDIUS_OUTCOME.lastNewCase)}
          </h3>
          <p className="mt-2 text-sm text-[#cfd8e8] max-w-3xl leading-relaxed">
            The U.S. CDC ended its response on{" "}
            {formatDate(HONDIUS_OUTCOME.cdcResponseEnded)}, and WHO declared the
            outbreak over on {formatDate(HONDIUS_OUTCOME.declaredOver)}. This
            page is now a historical record. Andes virus still circulates
            naturally in parts of Argentina and Chile. For current hantavirus
            news from WHO, CDC, ECDC, PAHO, Africa CDC and the media, see the{" "}
            <Link
              href="/#news"
              className="text-[#6ee7b7] hover:text-white underline-offset-2 hover:underline"
            >
              live news section on the homepage
            </Link>
            .
          </p>
        </section>

        {/* About hantavirus quick primer */}
        <section className="rounded-xl border border-white/[0.07] bg-[#0e1628]/60 p-5 md:p-6">
          <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#a78bfa] mb-2">
            Quick primer
          </div>
          <h3 className="font-syne text-lg font-bold text-[#f0f4ff] mb-2">
            What is Andes hantavirus?
          </h3>
          <p className="text-sm text-[#cfd8e8] leading-relaxed max-w-3xl">
            Andes virus is a New-World hantavirus circulating primarily in
            southern Argentina and Chile, where it is hosted by the
            long-tailed colilargo rat (<em>Oligoryzomys longicaudatus</em>). It
            is the only hantavirus with documented person-to-person
            transmission, which is what makes a cruise-ship cluster
            epidemiologically distinct from typical Sin Nombre-virus
            exposures in the United States. Case fatality of Andes
            hantavirus disease is approximately 25–40%. Initial symptoms are
            flu-like; rapid progression to Hantavirus Pulmonary Syndrome
            (HCPS) typically begins 4–10 days after onset.
          </p>
          <p className="text-sm text-[#8ea4c8] leading-relaxed mt-3 max-w-3xl">
            This is informational only. Clinical guidance should come from a
            licensed clinician or your local public-health authority.
          </p>
        </section>

        <p className="text-[11px] font-mono text-[#4a6080]">
          Last reviewed against WHO and CDC sources on{" "}
          {formatDate(HONDIUS_OUTCOME.lastReviewed)}. See <Link className="hover:text-[#f0f4ff]" href="/about">methodology</Link> for
          how each event is verified before listing.
        </p>
      </main>

      <Footer />
    </>
  );
}

function Stat({
  label,
  value,
  detail,
  accent,
  small,
}: {
  label: string;
  value: string;
  detail?: string;
  accent: string;
  small?: boolean;
}) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-[#0e1628]/80 p-4">
      <div
        className="text-[10px] font-mono uppercase tracking-[0.16em] font-semibold"
        style={{ color: accent }}
      >
        {label}
      </div>
      <div
        className={`mt-1.5 font-syne font-bold tracking-tight text-[#f0f4ff] tabular-nums ${
          small ? "text-base md:text-lg" : "text-2xl md:text-3xl"
        }`}
      >
        {value}
      </div>
      {detail && (
        <div className="mt-1 text-[11px] font-mono text-[#8ea4c8]">{detail}</div>
      )}
    </div>
  );
}

function Fact({ term, value }: { term: string; value: string }) {
  return (
    <div className="flex flex-col">
      <dt className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8ea4c8]">
        {term}
      </dt>
      <dd className="text-[#f0f4ff] mt-0.5">{value}</dd>
    </div>
  );
}
