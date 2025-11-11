"use client";

import clsx from "clsx";

type Props = {
  label: string;
  value: string;
  helper?: string;
  tone?: "neutral" | "positive" | "negative";
};

const toneClasses: Record<NonNullable<Props["tone"]>, string> = {
  neutral: "bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100",
  positive: "bg-emerald-100 text-emerald-900 dark:bg-emerald-500/10 dark:text-emerald-300",
  negative: "bg-rose-100 text-rose-900 dark:bg-rose-500/10 dark:text-rose-300",
};

export function MetricCard({ label, value, helper, tone = "neutral" }: Props) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <span
        className={clsx(
          "w-fit rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
          toneClasses[tone],
        )}
      >
        {label}
      </span>
      <p className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{value}</p>
      {helper ? <p className="text-sm text-zinc-600 dark:text-zinc-400">{helper}</p> : null}
    </div>
  );
}

