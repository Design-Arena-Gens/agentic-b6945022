import { Suspense } from "react";
import { IdeaCard } from "../components/IdeaCard";
import { MetricCard } from "../components/MetricCard";
import { PriceChart } from "../components/PriceChart";
import {
  analyzeGold,
  fetchGoldPrices,
  formatDisplayDate,
} from "../lib/gold";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

const percentFormatter = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 2,
  signDisplay: "always",
});

async function GoldDashboard() {
  const prices = await fetchGoldPrices();
  const analysis = analyzeGold(prices);
  const last30 = prices.slice(-30);

  const availabilityNote =
    "Live futures data from Yahoo Finance. Last 3 months, 1D interval.";

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-10 text-zinc-900 dark:text-zinc-100">
      <header className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Gold Trading Intelligence
          </p>
          <h1 className="mt-2 text-4xl font-bold leading-tight tracking-tight">
            Agentic briefing on daily gold price action
          </h1>
          <p className="mt-4 max-w-2xl text-base text-zinc-600 dark:text-zinc-300">
            This autonomous agent ingests the latest COMEX gold futures data, evaluates momentum and volatility,
            and surfaces actionable trade setups tailored to intraday and swing traders.
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-sm shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <p className="font-semibold text-zinc-700 dark:text-zinc-200">Last refresh</p>
          <p>{formatDisplayDate(analysis.stats.lastUpdated)}</p>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{availabilityNote}</p>
        </div>
      </header>

      <section className="grid gap-6 md:grid-cols-3">
        <MetricCard
          label="Spot Reference"
          tone={analysis.dayChange >= 0 ? "positive" : "negative"}
          value={priceFormatter.format(analysis.latestPrice)}
          helper={`Day move ${priceFormatter.format(analysis.dayChange)} (${percentFormatter.format(analysis.dayChangePercent)})`}
        />
        <MetricCard
          label="Momentum"
          value={`${analysis.stats.avg5Day.toFixed(2)} vs ${analysis.stats.avg20Day.toFixed(2)}`}
          helper={analysis.shortTermTrend}
        />
        <MetricCard
          label="Volatility"
          value={`${analysis.stats.atr14.toFixed(2)} ATR`}
          helper={analysis.volatility}
        />
      </section>

      <PriceChart data={last30} avg20={analysis.stats.avg20Day} latestPrice={analysis.latestPrice} />

      <section className="grid gap-6 md:grid-cols-2">
        <MetricCard label="Medium-term trend" value={analysis.stats.avg50Day.toFixed(2)} helper={analysis.mediumTermTrend} />
        <MetricCard
          label="Momentum Oscillators"
          value={`RSI 14: ${analysis.stats.rsi14.toFixed(1)}`}
          helper={analysis.momentum}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Trading plays surfaced</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Agent synthesizes moving averages, MACD differentials, rate-of-change, and volatility compression to present
          the highest-probability structures for the next session. Always layer in discretionary risk management.
        </p>
        <div className="grid gap-5 lg:grid-cols-3">
          {analysis.suggestions.map((suggestion) => (
            <IdeaCard key={suggestion.title} suggestion={suggestion} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-zinc-100 font-sans dark:from-black dark:via-zinc-950 dark:to-zinc-900">
      <Suspense fallback={<div className="flex h-screen items-center justify-center text-zinc-500">Loading gold intelligence…</div>}>
        <GoldDashboard />
      </Suspense>
    </div>
  );
}
