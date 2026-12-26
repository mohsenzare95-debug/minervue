
export default function NoteHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <header style={styles.header}>
      <div style={styles.subtitle}>
        {subtitle}
      </div>

      <div style={styles.title}>
        {title}
      </div>
    </header>
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: {
    textAlign: "center",
    padding: "24px 20px 22px",
    background: "#12444b",
    borderRadius: 8,
  },

  subtitle: {
    fontSize: 30,
    fontWeight: 500,
    letterSpacing: "-0.8px",
    color: "#ffffff",
    lineHeight: 1.1,
  },

  title: {
    marginTop: 9,
    fontSize: 13,
    color: "#dce9e8",
    fontWeight: 400,
  },
};
