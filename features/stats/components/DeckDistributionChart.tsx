"use client";

const PATTERNS = ["url(#p1)", "url(#p2)", "url(#p3)", "url(#p4)"];

type Props = {
  data: {
    name: string;
    value: number;
  }[];

  range: "day" | "week" | "month" | "year";
  setRange: (value: "day" | "week" | "month" | "year") => void;
};

export default function DeckDistributionChart({
  data,
  range,
  setRange,
}: Props) {
  const total = data.reduce((a, b) => a + b.value, 0);

  const svgSize = 380;
  const r = 80;
  const labelRadius = r + 50;
  const center = svgSize / 2;

  const slices = data.reduce<
    {
      name: string;
      value: number;
      start: number;
      end: number;
      pattern: string;
    }[]
  >((acc, d, i) => {
    const prevEnd = acc.length ? acc[acc.length - 1].end : 0;
    const angle = total === 0 ? 0 : (d.value / total) * Math.PI * 2;

    acc.push({
      ...d,
      start: prevEnd,
      end: prevEnd + angle,
      pattern: PATTERNS[i % PATTERNS.length],
    });

    return acc;
  }, []);

  return (
    <div style={styles.chartContainer}>

      {/* TITLE */}
      <div style={styles.title}>
        Deck Distribution
      </div>

      <div style={styles.titleDivider} />

      <div className="deck-distribution-layout">

        {/* PIE CHART */}
        <div className="deck-pie">
          {total === 0 ? (
            <div style={styles.empty}>
              No activity yet
            </div>
          ) : (
            <svg
              width="100%"
              height={svgSize}
              viewBox={`0 0 ${svgSize} ${svgSize}`}
              style={{
                width: "100%",
                maxWidth: 380,
                height: "auto",
                overflow: "visible",
                display: "block",
                margin: "0 auto",
                filter: "drop-shadow(0 5px 8px rgba(0,0,0,0.10))",
                animation: "statsPieEnter 0.7s ease-out both",
              }}
            >
              <defs>
                <pattern
                  id="p1"
                  width="6"
                  height="6"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M0 6 L6 0"
                    stroke="#171717"
                    strokeWidth="1.5"
                  />
                </pattern>

                <pattern
                  id="p2"
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                >
                  <circle
                    cx="2"
                    cy="2"
                    r="1.2"
                    fill="#171717"
                  />
                </pattern>

                <pattern
                  id="p3"
                  width="6"
                  height="6"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M0 0 L6 6 M6 0 L0 6"
                    stroke="#171717"
                    strokeWidth="1.3"
                  />
                </pattern>

                <pattern
                  id="p4"
                  width="6"
                  height="6"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M0 3 L6 3"
                    stroke="#171717"
                    strokeWidth="1.5"
                  />
                </pattern>
              </defs>

              {/* PIE */}
              {slices.map((s, i) => {
                const x1 = center + r * Math.cos(s.start);
                const y1 = center + r * Math.sin(s.start);

                const angle = s.end - s.start;
                const large = angle > Math.PI ? 1 : 0;

                const safeAngle =
                  angle === Math.PI * 2
                    ? Math.PI * 1.999
                    : angle;

                const x2 = center + r * Math.cos(s.start + safeAngle);
                const y2 = center + r * Math.sin(s.start + safeAngle);

                return (
                  <path
                    key={i}
                    d={`M ${center} ${center} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`}
                    fill={s.pattern}
                    stroke="#171717"
                    strokeWidth="2"
                  />
                );
              })}

              {/* PERCENTAGES */}
              {slices.map((s, i) => {
                const mid = (s.start + s.end) / 2;

                const px = center + r * 0.45 * Math.cos(mid);
                const py = center + r * 0.45 * Math.sin(mid);

                const percent = Math.round((s.value / total) * 100);

                return (
                  <g key={`pct-${i}`}>
                    <rect
                      x={px - 19}
                      y={py - 12}
                      width={38}
                      height={24}
                      rx={6}
                      fill="#12444b"
                    />

                    <text
                      x={px}
                      y={py}
                      fill="#ffffff"
                      fontSize="11"
                      fontWeight="600"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontFamily="Inter, system-ui, -apple-system, sans-serif"
                    >
                      {percent}%
                    </text>
                  </g>
                );
              })}

              {/* CONNECTORS AND LABELS */}
              {slices.map((s, i) => {
                const mid = (s.start + s.end) / 2;

                const innerR = r * 0.85;

                const x1 = center + innerR * Math.cos(mid);
                const y1 = center + innerR * Math.sin(mid);

                const x2 = center + (labelRadius + 10) * Math.cos(mid);
                const y2 = center + (labelRadius + 10) * Math.sin(mid);

                const dx = x2 - x1;
                const dy = y2 - y1;

                const cx1 = x1 + dx * 0.3 - dy * 0.2;
                const cy1 = y1 + dy * 0.3 + dx * 0.2;

                const cx2 = x1 + dx * 0.7 - dy * 0.2;
                const cy2 = y1 + dy * 0.7 + dx * 0.2;

                const isRight = x2 > center;

                return (
                  <g key={`conn-${i}`}>
                    <path
                      d={`M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`}
                      stroke="#789895"
                      strokeWidth="1.3"
                      fill="none"
                    />

                    <circle
                      cx={x1}
                      cy={y1}
                      r={3}
                      fill="#12444b"
                    />

                    <circle
                      cx={x2}
                      cy={y2}
                      r={3}
                      fill="#12444b"
                    />

                    <text
                      x={x2 + (isRight ? 10 : -10)}
                      y={y2}
                      fontSize="13"
                      fontFamily="Inter, system-ui, -apple-system, sans-serif"
                      textAnchor={isRight ? "start" : "end"}
                      dominantBaseline="middle"
                      fill="#12444b"
                    >
                      {s.name.charAt(0).toUpperCase() + s.name.slice(1)}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
        </div>

        {/* LEGEND AND TIME INTERVALS */}
        <div className="deck-distribution-side">

          {/* LEGEND */}
          {total > 0 && (
            <div className="legend" style={styles.legend}>
              {slices.map((s, i) => {
                const percent = Math.round((s.value / total) * 100);

                return (
                  <div
                    key={`${s.name}-${i}`}
                    style={styles.legendItem}
                  >
                    <div style={styles.legendSwatch}>
                      <svg
                        width="12"
                        height="32"
                        viewBox="0 0 12 32"
                      >
                        <rect
                          x="1"
                          y="1"
                          width="10"
                          height="30"
                          rx="2"
                          fill={s.pattern}
                          stroke="#171717"
                          strokeWidth="1"
                        />
                      </svg>
                    </div>

                    <div style={styles.legendContent}>
                      <div style={styles.legendText}>
                        <div style={styles.legendName}>
                          {s.name}
                        </div>

                        <div style={styles.legendMeta}>
                          {s.value} cards
                        </div>
                      </div>

                      <div style={styles.legendPercent}>
                        {percent}%
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* RANGE SELECTOR */}
          <div style={styles.rangeSection}>
            <div style={styles.rangeLabel}>
              Time interval
            </div>

            <div style={styles.row}>
              {(["day", "week", "month", "year"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  aria-pressed={range === r}
                  style={{
                    ...styles.btn,
                    background: range === r ? "#12444b" : "#ffffff",
                    color: range === r ? "#ffffff" : "#12444b",
                    borderColor: range === r ? "#12444b" : "#dce9e8",
                  }}
                >
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* EXPLANATION */}
          {total > 0 && (
            <div style={styles.note}>
              Distribution is based on the number of cards in each deck,
              not the number of reviews.
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  chartContainer: {
    width: "100%",
    maxWidth: "100%",
    minWidth: 0,
    height: "100%",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    padding: 18,
    borderRadius: 14,
    background: "#ffffff",
    border: "1px solid #e3ecea",
    boxShadow: "0 4px 18px rgba(18,68,75,0.055)",
    boxSizing: "border-box",
  },

  title: {
    fontWeight: 700,
    fontSize: 17,
    color: "#12444b",
    textAlign: "left",
    marginBottom: 10,
  },

  titleDivider: {
    width: 44,
    height: 3,
    background: "#dce9e8",
    borderRadius: 999,
    marginBottom: 8,
  },

  empty: {
    color: "#718080",
    fontSize: 14,
    padding: 55,
    textAlign: "center",
  },

  legend: {
    width: "100%",
    marginTop: 0,
    marginBottom: 4,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))",
    gap: 9,
  },

  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: 9,
    padding: "10px 9px",
    border: "1px solid #e3ecea",
    borderRadius: 9,
    background: "#fbfdfc",
    minWidth: 0,
    boxSizing: "border-box",
  },

  legendSwatch: {
    width: 14,
    height: 34,
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
  },

  legendContent: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    minWidth: 0,
    gap: 6,
  },

  legendText: {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
  },

  legendName: {
    fontSize: 13,
    fontWeight: 600,
    color: "#12444b",
    lineHeight: 1.2,
    overflowWrap: "anywhere",
  },

  legendMeta: {
    marginTop: 3,
    fontSize: 11,
    color: "#718080",
    lineHeight: 1.2,
  },

  legendPercent: {
    fontSize: 13,
    fontWeight: 700,
    color: "#12444b",
    flexShrink: 0,
  },

  rangeSection: {
    width: "100%",
    marginTop: 15,
    paddingTop: 13,
    borderTop: "1px solid #edf2f1",
  },

  rangeLabel: {
    fontSize: 11,
    fontWeight: 700,
    color: "#718080",
    marginBottom: 9,
    letterSpacing: "0.3px",
    textTransform: "uppercase",
  },

  row: {
    width: "100%",
    display: "flex",
    gap: 8,
    flexWrap: "wrap",
    justifyContent: "flex-start",
  },

  btn: {
    minWidth: 66,
    padding: "8px 14px",
    borderRadius: 8,
    border: "1px solid #dce9e8",
    background: "#ffffff",
    color: "#12444b",
    fontSize: 12,
    fontWeight: 650,
    cursor: "pointer",
    transition: "all .2s ease",
  },

  note: {
    marginTop: 12,
    fontSize: 11,
    lineHeight: 1.6,
    color: "#899695",
    textAlign: "left",
  },
};