"use client";

import type { TradingSuggestion } from "../lib/gold";
import clsx from "clsx";

type Props = {
  suggestion: TradingSuggestion;
};

const biasColors: Record<TradingSuggestion["bias"], string> = {
  bullish: "bg-emerald-100 text-emerald-900 dark:bg-emerald-500/10 dark:text-emerald-300",
  bearish: "bg-rose-100 text-rose-900 dark:bg-rose-500/10 dark:text-rose-300",
  neutral: "bg-sky-100 text-sky-900 dark:bg-sky-500/10 dark:text-sky-300",
};

export function IdeaCard({ suggestion }: Props) {
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center gap-3">
        <span
          className={clsx(
            "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
            biasColors[suggestion.bias],
          )}
        >
          {suggestion.bias}
        </span>
        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          {suggestion.title}
        </h3>
      </div>
      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{suggestion.rationale}</p>
      <div className="space-y-2 rounded-xl bg-zinc-50 p-4 text-sm text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300">
        <p>
          <span className="font-semibold text-zinc-800 dark:text-zinc-100">Trigger:</span> {suggestion.confirmation}
        </p>
        {suggestion.stopLoss && (
          <p>
            <span className="font-semibold text-zinc-800 dark:text-zinc-100">Risk:</span> {suggestion.stopLoss}
          </p>
        )}
        {suggestion.takeProfit && (
          <p>
            <span className="font-semibold text-zinc-800 dark:text-zinc-100">Reward:</span> {suggestion.takeProfit}
          </p>
        )}
      </div>
    </article>
  );
}
