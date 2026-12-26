"use client";

import DailyActivityChart from "@/features/stats/components/DailyActivityChart";
import DeckDistributionChart from "@/features/stats/components/DeckDistributionChart";

import { useStatistics } from "@/features/stats/hooks/useStatistics";

export default function StatsPage() {
  const {
    dailyActivity,
    dailyActivityScale,
    distribution,
    range,
    setRange,
    monthLabel,
    setMonthOffset,
  } = useStatistics();

  return (
    <main className="stats-page">
      <h1 className="stats-page-title">Statistics</h1>

      <div className="stats-main-grid">

        {/* LEFT: DECK DISTRIBUTION */}
        <section className="stats-distribution">
          <DeckDistributionChart
            data={distribution}
            range={range}
            setRange={setRange}
          />
        </section>

        {/* RIGHT: DAILY ACTIVITY */}
        <section className="stats-activity">
          <DailyActivityChart
            data={dailyActivity}
            scale={dailyActivityScale}
            monthLabel={monthLabel}
            onPrevMonth={() => setMonthOffset((m) => m + 1)}
            onNextMonth={() => setMonthOffset((m) => Math.max(0, m - 1))}
          />
        </section>

      </div>
    </main>
  );
}