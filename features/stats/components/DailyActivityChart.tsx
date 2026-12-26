"use client";

type Props = {
  data: { day: number; value: number }[];
  monthLabel: string;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  scale?: { maxScale: number; ticks: number[] };
};

export default function DailyActivityChart({
  data,
  monthLabel,
  onPrevMonth,
  onNextMonth,
  scale,
}: Props) {
  const CHART_HEIGHT = 210;

  const maxScale = Math.max(1, scale?.maxScale ?? 1);

  const ticks = Array.from(
    new Set([
      0,
      ...(scale?.ticks ?? [maxScale]),
      maxScale,
    ])
  )
    .filter((tick) => Number.isFinite(tick) && tick >= 0)
    .sort((a, b) => a - b);

  const totalCards = data.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const activeDays = data.filter(
    (item) => item.value > 0
  ).length;

  return (
    <div style={styles.wrapper}>

      {/* HEADER */}
      <div style={styles.header}>

        <div style={styles.titleBlock}>
          <div style={styles.topTitle}>
            Daily Activity
          </div>

          <div style={styles.subTitle}>
            Your daily card review activity
          </div>
        </div>

        {/* MONTH NAVIGATION */}
        <div style={styles.nav}>

          <button
            type="button"
            onClick={onPrevMonth}
            style={styles.navBtn}
            aria-label="Previous month"
          >
            ←
          </button>

          <div style={styles.monthTitle}>
            {monthLabel}
          </div>

          <button
            type="button"
            onClick={onNextMonth}
            style={styles.navBtn}
            aria-label="Next month"
          >
            →
          </button>

        </div>
      </div>

      {/* SUMMARY */}
      <div style={styles.summaryRow}>

        <div style={styles.summaryCard}>
          <div style={styles.summaryLabel}>
            Cards reviewed
          </div>

          <div style={styles.summaryValue}>
            {totalCards.toLocaleString()}
          </div>
        </div>

        <div style={styles.summaryCard}>
          <div style={styles.summaryLabel}>
            Active days
          </div>

          <div style={styles.summaryValue}>
            {activeDays}
          </div>
        </div>

      </div>

      {/* CHART */}
      <div style={styles.chartContainer}>

        {/* Y AXIS */}
        <div style={styles.yAxis}>
          {ticks.slice().reverse().map((tick, i) => {
            const perc = (tick / maxScale) * 100;

            return (
              <div
                key={i}
                style={{
                  ...styles.yTick,
                  bottom: `${perc}%`,
                }}
              >
                {tick}
              </div>
            );
          })}
        </div>

        {/* CHART BODY */}
        <div style={styles.plotColumn}>

          <div style={styles.chartBody}>

            {/* GRID */}
            <div style={styles.grid}>
              {ticks.map((tick, i) => {
                const perc = (tick / maxScale) * 100;

                return (
                  <div
                    key={i}
                    style={{
                      ...styles.gridLine,
                      bottom: `${perc}%`,
                    }}
                  />
                );
              })}
            </div>

            {/* BARS */}
            <div style={styles.bars}>
              {data.map((d, i) => {
                const ratio = Math.min(
                  1,
                  Math.max(0, d.value / maxScale)
                );

                const height =
                  d.value > 0
                    ? Math.max(4, ratio * CHART_HEIGHT)
                    : 0;

                return (
                  <div
                    key={i}
                    style={styles.barWrap}
                    title={`Day ${d.day}: ${d.value} cards`}
                  >
                    <div
                      style={{
                        ...styles.bar,
                        height,
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {/* BASELINE */}
            <div style={styles.xAxis} />

            {/* EMPTY STATE */}
            {totalCards === 0 && (
              <div style={styles.emptyState}>
                No activity recorded this month
              </div>
            )}

          </div>

          {/* X AXIS DAY LABELS */}
          <div style={styles.xAxisLabels}>
            {data.map((d, i) => {
              const showLabel =
                i === 0 ||
                d.day % 5 === 0 ||
                i === data.length - 1;

              return (
                <div
                  key={i}
                  style={{
                    ...styles.xAxisLabel,
                    color: showLabel ? "#718080" : "transparent",
                  }}
                >
                  {showLabel ? d.day : ""}
                </div>
              );
            })}
          </div>

        </div>
      </div>

      {/* FOOTNOTE */}
      <div style={styles.footer}>
        Each bar represents the number of cards reviewed on that day.
      </div>

    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    width: "100%",
    height: "100%",
    minWidth: 0,
    padding: 20,
    borderRadius: 14,
    background: "#ffffff",
    border: "1px solid #e3ecea",
    boxShadow: "0 4px 18px rgba(18,68,75,0.055)",
    boxSizing: "border-box",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 14,
    marginBottom: 20,
    flexWrap: "wrap",
  },

  titleBlock: {
    minWidth: 0,
  },

  topTitle: {
    fontSize: 17,
    fontWeight: 700,
    color: "#12444b",
    lineHeight: 1.4,
  },

  subTitle: {
    marginTop: 3,
    fontSize: 11,
    color: "#899695",
    lineHeight: 1.5,
  },

  nav: {
    display: "flex",
    alignItems: "center",
    gap: 7,
    padding: 4,
    borderRadius: 10,
    background: "#f5f8f7",
    border: "1px solid #e8efed",
  },

  monthTitle: {
    minWidth: 105,
    textAlign: "center",
    fontSize: 12,
    fontWeight: 700,
    color: "#12444b",
    whiteSpace: "nowrap",
  },

  navBtn: {
    width: 29,
    height: 29,
    borderRadius: 7,
    border: "1px solid #dce9e8",
    background: "#ffffff",
    color: "#12444b",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 17,
    fontWeight: 600,
    lineHeight: 1,
    transition: "all .2s ease",
  },

  summaryRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
    marginBottom: 23,
  },

  summaryCard: {
    minWidth: 0,
    padding: "12px 14px",
    background: "#f5f8f7",
    border: "1px solid #e6eeec",
    borderRadius: 10,
    boxSizing: "border-box",
  },

  summaryLabel: {
    fontSize: 10,
    color: "#718080",
    fontWeight: 550,
    lineHeight: 1.5,
  },

  summaryValue: {
    marginTop: 5,
    fontSize: 21,
    fontWeight: 750,
    color: "#12444b",
    lineHeight: 1.2,
    fontVariantNumeric: "tabular-nums",
  },

  chartContainer: {
    display: "flex",
    gap: 9,
    alignItems: "stretch",
    width: "100%",
    minWidth: 0,
  },

  yAxis: {
  width: 26,
  flexShrink: 0,
  position: "relative",
  height: 210,
},

  yTick: {
    position: "absolute",
    right: 0,
    transform: "translateY(50%)",
    fontSize: 10,
    color: "#899695",
    textAlign: "right",
    fontVariantNumeric: "tabular-nums",
  },

  plotColumn: {
    flex: 1,
    minWidth: 0,
  },

  chartBody: {
  width: "100%",
  height: 210,
  position: "relative",
  background: "linear-gradient(180deg, #ffffff 0%, #fbfdfc 100%)",
  borderBottom: "1px solid #dce9e8",
},

  grid: {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
  },

  gridLine: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 0,
    borderTop: "1px dashed rgba(18,68,75,0.12)",
  },

  bars: {
    position: "absolute",
    inset: "0 0 1px",
    display: "flex",
    alignItems: "stretch",
    gap: 3,
  },

  barWrap: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    overflow: "hidden",
    background: "rgba(220,233,232,0.42)",
    borderRadius: "5px 5px 0 0",
  },

  bar: {
    width: "100%",
    background: "linear-gradient(180deg, #659d98 0%, #12444b 100%)",
    borderRadius: "5px 5px 0 0",
    transition: "height .3s ease",
  },

  xAxis: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 1,
    background: "rgba(18,68,75,0.25)",
  },

  xAxisLabels: {
    display: "flex",
    alignItems: "center",
    gap: 3,
    height: 22,
    marginTop: 5,
  },

  xAxisLabel: {
    flex: 1,
    minWidth: 0,
    textAlign: "center",
    fontSize: 9,
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
  },

  emptyState: {
    position: "absolute",
    left: 0,
    right: 0,
    top: "48%",
    transform: "translateY(-50%)",
    textAlign: "center",
    color: "#899695",
    fontSize: 11,
    pointerEvents: "none",
  },

  footer: {
    marginTop: 16,
    paddingTop: 12,
    borderTop: "1px solid #edf2f1",
    color: "#899695",
    fontSize: 10,
    lineHeight: 1.6,
  },
};