import Link from "next/link";
import { formatDate } from "@/lib/data/blog";
import { HONDIUS_OUTCOME } from "@/lib/data/outbreak-hondius";
import Counters from "./Counters";
import UpdateCountdown from "./UpdateCountdown";

export default function Hero({ dataAsOf }: { dataAsOf: string }) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.07]">
      <div className="mx-auto max-w-7xl px-4 md:px-6 pt-10 md:pt-16 pb-8 md:pb-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-3">
          <Link
            href="/outbreaks/mv-hondius"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#34d399]/40 bg-[#34d399]/10 hover:bg-[#34d399]/20 transition"
          >
            <span
              className="inline-block w-1.5 h-1.5 rounded-full bg-[#34d399]"
              aria-hidden
            />
            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#6ee7b7]">
              MV Hondius outbreak over · {formatDate(HONDIUS_OUTCOME.declaredOver)}
            </span>
          </Link>
          <UpdateCountdown variant="compact" />
        </div>
        <h1 className="font-syne text-4xl md:text-6xl font-bold tracking-tight text-[#f0f4ff] max-w-3xl">
          Global hantavirus
          <span className="text-[#fca5a5]"> map.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base md:text-lg text-[#8ea4c8] leading-relaxed">
          An interactive hantavirus map of confirmed cases, deaths, and
          case-fatality rate in every reporting country — compiled from the latest
          published reports by PAHO, ECDC, and national health authorities. Click any hot-spot for the full country
          breakdown.
        </p>
        <div className="mt-8">
          <Counters dataAsOf={dataAsOf} />
        </div>
      </div>
    </section>
  );
}
