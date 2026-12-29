"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { source } from "@/lib/data/sources";
import { TIMELINE } from "@/lib/data/timeline";

export default function TrendsChart() {
  const report = source("ecdc-aer-2023");

  return (
    <div className="rounded-xl border border-white/[0.07] bg-[#0e1628]/60 p-5">
      <div className="mb-4">
        <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#fbbf24]">
          Reported cases per year
        </div>
        <h2 className="font-syne text-xl font-bold text-[#f0f4ff] mt-0.5">
          Hantavirus cases in Europe, 2019–2023
        </h2>
        <p className="mt-1 text-sm text-[#8ea4c8]">
          Numbers rise and fall sharply from year to year, largely with
          rodent populations.
        </p>
      </div>
      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={TIMELINE}
            margin={{ top: 20, right: 12, left: 0, bottom: 0 }}
          >
            <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis
              dataKey="year"
              tick={{ fill: "#8ea4c8", fontSize: 11 }}
              tickLine={false}
              axisLine={{ stroke: "rgba(255,255,255,0.07)" }}
            />
            <YAxis
              tick={{ fill: "#8ea4c8", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => v.toLocaleString("en-US")}
            />
            <Tooltip
              cursor={{ fill: "rgba(255,255,255,0.04)" }}
              contentStyle={{
                background: "#0e1628",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 8,
                fontFamily: "Inter, system-ui, sans-serif",
                fontSize: 12,
              }}
              labelStyle={{ color: "#f0f4ff", fontWeight: 700 }}
              itemStyle={{ color: "#f0f4ff" }}
              formatter={(v) =>
                typeof v === "number" ? v.toLocaleString("en-US") : String(v)
              }
            />
            <Bar
              dataKey="cases"
              name="Cases"
              fill="#fbbf24"
              maxBarSize={48}
              radius={[4, 4, 0, 0]}
            >
              <LabelList
                dataKey="cases"
                position="top"
                fill="#f0f4ff"
                fontSize={12}
                formatter={(v) =>
                  typeof v === "number" ? v.toLocaleString("en-US") : v
                }
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-3 text-xs text-[#8ea4c8]">
        EU/EEA countries only; the UK and Russia are not included. Source:{" "}
        <a
          href={report?.url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-[#f0f4ff]"
        >
          ECDC annual report for 2023
        </a>
        .
      </p>
    </div>
  );
}
