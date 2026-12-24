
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
  const CHART_HEIGHT = 220;
  const maxScale = scale?.maxScale ?? 1;

  let ticks = scale?.ticks ?? [maxScale];

  if (!ticks.includes(maxScale)) {
    ticks = [...ticks, maxScale];
  }

  const sortedTicks = [...ticks].sort((a, b) => a - b);

  return (
    <div style={styles.wrapper}>
      <div style={styles.header}>
        <div style={styles.titleBlock}>
          <div style={styles.titleLine}>
            <div style={styles.topTitle}>Daily Activity</div>
            <div style={styles.subTitle}>based on cards number</div>
          </div>
        </div>

        <div style={styles.nav}>
          <button
            onClick={onPrevMonth}
            style={styles.navBtn}
            aria-label="Previous month"
          >
            ←
          </button>

          <div style={styles.monthTitle}>{monthLabel}</div>

          <button
            onClick={onNextMonth}
            style={styles.navBtn}
            aria-label="Next month"
          >
            →
          </button>
        </div>
      </div>

      <div style={styles.chartContainer}>
        <div style={styles.yAxis}>
          {sortedTicks.slice().reverse().map((tick, i) => {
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

        <div style={styles.chartBody}>
          <div style={styles.grid}>
            {sortedTicks.map((tick, i) => {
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

          <div style={styles.bars}>
            {data.map((d, i) => {
              const ratio = maxScale > 0 ? d.value / maxScale : 0;
              const height = Math.max(6, ratio * CHART_HEIGHT);

              return (
                <div key={i} style={styles.barWrap}>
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

          <div style={styles.xAxis} />
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
  width: "100%",
  padding: 16,
  borderRadius: 10,
  background: "#ffffff",
  border: "1px solid #e5e5e5",
  boxSizing: "border-box",
},

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginBottom: 18,
    flexWrap: "wrap",
  },

  titleBlock: {
    minWidth: 0,
  },

  titleLine: {
    display: "flex",
    alignItems: "baseline",
    flexWrap: "wrap",
    columnGap: 8,
    rowGap: 2,
  },

  topTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: "#12444b",
    whiteSpace: "nowrap",
  },

  subTitle: {
    fontSize: 11,
    color: "#718080",
    whiteSpace: "nowrap",
  },

  nav: {
    display: "flex",
    alignItems: "center",
    gap: 9,
  },

  monthTitle: {
    minWidth: 112,
    textAlign: "center",
    fontSize: 14,
    fontWeight: 700,
    color: "#12444b",
    whiteSpace: "nowrap",
  },

  navBtn: {
    width: 32,
    height: 32,
    borderRadius: 9,
    border: "1px solid #dce9e8",
    background: "#dce9e8",
    color: "#12444b",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 19,
    fontWeight: 700,
    lineHeight: 1,
    transition: "all .2s ease",
  },

  chartContainer: {
    display: "flex",
    gap: 8,
    alignItems: "stretch",
    height: 220,
  },

  yAxis: {
    width: 24,
    flexShrink: 0,
    position: "relative",
    height: 220,
  },

  yTick: {
    position: "absolute",
    right: 0,
    transform: "translateY(50%)",
    fontSize: 11,
    color: "#718080",
    textAlign: "right",
  },

  chartBody: {
  flex: 1,
  minWidth: 0,
  position: "relative",
  height: 220,
  background: "#ffffff",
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
  inset: 0,
  display: "flex",
  alignItems: "stretch",
  gap: 3,
},

 bar: {
  width: "100%",
  background: "#171717",
  borderRadius: "3px 3px 0 0",
},

  barWrap: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    alignItems: "flex-end",
  },


  xAxis: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 1,
    background: "rgba(18,68,75,0.25)",
  },
};
