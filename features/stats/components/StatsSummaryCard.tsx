
"use client";

import {
  BookOpen,
  Layers3,
  ClipboardList,
  Medal,
  Target,
} from "lucide-react";

type Props = {
  seenCards: number;
  masteredCards: number;
  score: number;
};

const sampleNotes = [
  { name: "Retina", completed: 2, total: 71 },
  { name: "Glaucoma", completed: 8, total: 64 },
  { name: "Cornea", completed: 4, total: 52 },
];

const sampleMCQ = [
  { name: "Retina", completed: 12, total: 250 },
  { name: "Glaucoma", completed: 8, total: 180 },
  { name: "Cornea", completed: 5, total: 160 },
];

export default function StatsSummaryCard({
  seenCards,
  masteredCards,
  score,
}: Props) {
  return (
    <div style={styles.wrapper}>
      {/* NOTE PROGRESS */}
      <section style={styles.noteSection}>
        <div style={styles.sectionHeader}>
          <div style={styles.sectionIcon}>
            <BookOpen size={17} />
          </div>
          <div style={styles.sectionTitle}>Note Progress</div>
        </div>

        <div style={styles.noteGrid}>
          {sampleNotes.map((item) => (
            <ProgressRow
              key={item.name}
              name={item.name}
              completed={item.completed}
              total={item.total}
              unit="pages"
            />
          ))}
        </div>
      </section>

      {/* BOTTOM SECTIONS */}
      <div className="stats-summary-bottom" style={styles.bottomGrid}>
        {/* FLASHCARDS */}
        <section style={styles.section}>
          <div style={styles.sectionHeader}>
            <div style={styles.sectionIcon}>
              <Layers3 size={17} />
            </div>
            <div style={styles.sectionTitle}>Flashcards</div>
          </div>

          <div style={styles.metrics}>
            <Metric
              label="Seen Cards"
              value={seenCards}
            />

            <Metric
              label="Mastered"
              value={masteredCards}
            />

            <Metric
              label="Score"
              value={`${score}%`}
              noBorder
            />
          </div>
        </section>

        {/* MCQ */}
        <section style={styles.section}>
          <div style={styles.sectionHeader}>
            <div style={styles.sectionIcon}>
              <ClipboardList size={17} />
            </div>
            <div style={styles.sectionTitle}>MCQ</div>
          </div>

          <div style={styles.progressList}>
            {sampleMCQ.map((item) => (
              <ProgressRow
                key={item.name}
                name={item.name}
                completed={item.completed}
                total={item.total}
                unit="questions"
              />
            ))}
          </div>
        </section>
      </div>

      <div style={styles.sampleNote}>
        Note and MCQ figures are sample data.
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  noBorder = false,
}: {
  label: string;
  value: number | string;
  noBorder?: boolean;
}) {
  return (
    <div
      style={{
        ...styles.metric,
        ...(noBorder ? { borderBottom: "none" } : {}),
      }}
    >
      <span style={styles.metricLabel}>{label}</span>
      <strong style={styles.metricValue}>{value}</strong>
    </div>
  );
}

function ProgressRow({
  name,
  completed,
  total,
  unit,
}: {
  name: string;
  completed: number;
  total: number;
  unit: string;
}) {
  const percentage = total > 0 ? (completed / total) * 100 : 0;

  return (
    <div style={styles.progressItem}>
      <div style={styles.progressTop}>
        <span style={styles.progressName}>{name}</span>
        <span style={styles.progressCount}>
          {completed} / {total} {unit}
        </span>
      </div>

      <div style={styles.progressTrack}>
        <div
          style={{
            ...styles.progressFill,
            width: `${percentage}%`,
          }}
        />
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    width: "100%",
    margin: "0 auto",
    padding: 17,
    borderRadius: 10,
    background: "rgba(255,255,255,0.82)",
    border: "1px solid #e3ecea",
    boxShadow: "0 4px 18px rgba(18,68,75,0.055)",
    boxSizing: "border-box",
    backdropFilter: "blur(8px)",
  },

  noteSection: {
    padding: 14,
    border: "1px solid #e3ecea",
    borderRadius: 9,
    background: "#ffffff",
  },

  sectionHeader: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    paddingBottom: 10,
    marginBottom: 10,
    borderBottom: "1px solid #edf2f1",
  },

  sectionIcon: {
    width: 29,
    height: 29,
    borderRadius: 8,
    background: "#12444b",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: "#12444b",
  },

  noteGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: 16,
  },

  bottomGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: 12,
    marginTop: 12,
  },

  section: {
    minWidth: 0,
    padding: 13,
    border: "1px solid #e3ecea",
    borderRadius: 9,
    background: "#ffffff",
    boxSizing: "border-box",
  },

  metrics: {
    display: "flex",
    flexDirection: "column",
  },

  metric: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    padding: "12px 0",
    borderBottom: "1px solid #edf2f1",
  },

  metricLabel: {
    fontSize: 12,
    fontWeight: 500,
    color: "#586b69",
  },

  metricValue: {
    fontSize: 17,
    fontWeight: 800,
    color: "#12444b",
    letterSpacing: "-0.3px",
    flexShrink: 0,
  },

  progressList: {
    display: "flex",
    flexDirection: "column",
    gap: 15,
    paddingTop: 4,
  },

  progressItem: {
    display: "flex",
    flexDirection: "column",
    gap: 7,
  },

  progressTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 8,
  },

  progressName: {
    fontSize: 12,
    fontWeight: 600,
    color: "#12444b",
  },

  progressCount: {
    fontSize: 10.5,
    color: "#718080",
    textAlign: "right",
  },

  progressTrack: {
    width: "100%",
    height: 5,
    borderRadius: 999,
    background: "#edf3f2",
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    borderRadius: 999,
    background: "linear-gradient(90deg, #789895, #12444b)",
  },

  sampleNote: {
    marginTop: 12,
    textAlign: "center",
    fontSize: 10.5,
    color: "#899997",
  },
};
