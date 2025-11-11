"use client";

import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis, ResponsiveContainer, ReferenceLine } from "recharts";
import type { GoldPricePoint } from "../lib/gold";
import { format } from "date-fns";
import { format as d3Format } from "d3-format";
import clsx from "clsx";

type Props = {
  data: GoldPricePoint[];
  avg20: number;
  latestPrice: number;
};

const priceFormatter = d3Format("$,.0f");

function formatTick(value: number) {
  return priceFormatter(value);
}

export function PriceChart({ data, avg20, latestPrice }: Props) {
  return (
    <div className="h-72 w-full rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <h2 className="text-sm font-semibold text-zinc-600 dark:text-zinc-400">
        Gold futures (COMEX) — Daily closes
      </h2>
      <ResponsiveContainer width="100%" height="90%">
        <AreaChart data={data.map((point) => ({ ...point, label: format(point.date, "MMM d") }))} margin={{ top: 16, right: 16, left: 0, bottom: 8 }}>
          <defs>
            <linearGradient id="colorGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#facc15" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#facc15" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" className="dark:stroke-zinc-800" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} interval="preserveStartEnd" tick={{ fill: "#71717a", fontSize: 12 }} />
          <YAxis tickFormatter={formatTick} tickLine={false} axisLine={false} tick={{ fill: "#71717a", fontSize: 12 }} domain={["dataMin - 50", "dataMax + 50"]} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#09090b",
              borderRadius: "0.75rem",
              border: "1px solid #27272a",
            }}
            labelStyle={{ color: "#fafafa" }}
            formatter={(value: number) => priceFormatter(value)}
          />
          <ReferenceLine y={avg20} stroke="#f97316" strokeDasharray="5 5" />
          <ReferenceLine y={latestPrice} stroke="#22c55e" strokeDasharray="3 3" />
          <Area type="monotone" dataKey="close" stroke="#facc15" fill="url(#colorGold)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
        <LegendPill color="bg-amber-400/60" label="Close" />
        <LegendPill color="bg-orange-500/40" label="20-day average" />
        <LegendPill color="bg-emerald-400/40" label="Latest price" />
      </div>
    </div>
  );
}

function LegendPill({ color, label }: { color: string; label: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3 py-1 font-medium",
        "dark:border-zinc-800",
      )}
    >
      <span className={clsx("h-2 w-8 rounded-full", color)} />
      {label}
    </span>
  );
}
