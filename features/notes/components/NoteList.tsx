//features\notes\components\NoteList.tsx

"use client";

import Link from "next/link";
import Image from "next/image";
import { notes } from "@/data/notes";
import { renderNoteDescription } from "@/shared/icons/renderNoteDescription";

export default function NoteList() {
  return (
    <div style={styles.list}>
      {Object.entries(notes).map(([volumeKey, volume]) => {
        // Find the first section of the first chapter
        const firstChapter = volume.chapters[0];
        const firstSection = firstChapter?.sections[0];

        if (!firstChapter || !firstSection) return null;

        return (
          <Link
            key={volumeKey}
            href={`/notes/${volumeKey}/${firstChapter.key}/${firstSection.slug}`}
            style={styles.link}
          >
            <div style={styles.card}>
              <div style={styles.backPaper1} />
              <div style={styles.backPaper2} />

              <div style={styles.paper}>
                <div style={styles.clip}>
                  <div style={styles.clipInner} />
                </div>

                <div style={styles.left}>
                  <div style={styles.iconWrap}>
                    <Image
                      src={`/notes-icons/${volumeKey}.png`}
                      alt=""
                      width={86}
                      height={86}
                      draggable={false}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "50%",
                      }}
                    />
                  </div>

                  <div style={styles.divider} />

                  <div style={styles.title}>
                    {volume.title}
                  </div>
                </div>

                
<div style={styles.right}>
  <div style={styles.description}>
    <p>
      A focused review of high-yield and complex topics from the
      AAO BCSC {volume.title} volume.
    </p>

    <ul>
      <li>Concise, interactive topic summaries</li>
      <li>Fill-in-the-blank exercises for active recall</li>
      <li>High-yield MCQs with explanations</li>
      <li>Focused on key concepts for ophthalmology board preparation</li>
    </ul>
  </div>
</div>
</div>
</div>
</Link>

        );
      })}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    width: "100%",
  },

  link: {
    textDecoration: "none",
    color: "inherit",
    display: "block",
  },

  card: {
    position: "relative",
    width: "100%",
    minHeight: 180,
    boxSizing: "border-box",
    paddingTop: 5,
    paddingRight: 3,
    paddingBottom: 7,
    paddingLeft: 3,
  },

  backPaper1: {
    position: "absolute",
    left: 10,
    right: 10,
    top: 8,
    bottom: 1,
    background: "#12444b",
    borderRadius: 8,
    transform: "rotate(-1.3deg)",
    zIndex: 0,
  },

  backPaper2: {
    position: "absolute",
    left: 6,
    right: 7,
    top: 5,
    bottom: 4,
    background: "#dce9e8",
    borderRadius: 8,
    transform: "rotate(1.4deg)",
    zIndex: 1,
  },

  paper: {
    position: "relative",
    zIndex: 2,
    width: "100%",
    minHeight: 180,
    background: "#fff",
    border: "1px solid #eeeeee",
    borderRadius: 8,
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    overflow: "visible",
    boxShadow: "0 5px 16px rgba(0,0,0,.07)",
    transform: "rotate(-0.25deg)",
  },

  left: {
    width: "38%",
    minWidth: 130,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px 12px 24px 18px",
    boxSizing: "border-box",
  },

  iconWrap: {
    width: 86,
    height: 86,
    borderRadius: "50%",
    overflow: "hidden",
    marginBottom: 13,
  },

  divider: {
    width: 34,
    height: 3,
    borderRadius: 999,
    background: "#12444b",
    marginBottom: 11,
  },

  title: {
    fontSize: 18,
    fontWeight: 500,
    color: "#222",
    lineHeight: 1.2,
    textAlign: "center",
  },

  right: {
    flex: 1,
    padding: "24px 14px",
    boxSizing: "border-box",
  },

  description: {
    width: "calc(100% + 20px)",
    marginLeft: -20,
    fontSize: 13,
    lineHeight: 1.7,
    color: "#666",
  },

  clip: {
    position: "absolute",
    right: 22,
    top: -12,
    width: 16,
    height: 38,
    border: "2.5px solid #777",
    borderRadius: "9px 9px 7px 7px",
    transform: "rotate(17deg)",
    boxSizing: "border-box",
    background: "transparent",
    zIndex: 10,
    filter: "drop-shadow(0 1px 1px rgba(0,0,0,.15))",
  },

  clipInner: {
    position: "absolute",
    left: 3,
    top: 5,
    width: 7,
    height: 25,
    borderLeft: "1.8px solid #777",
    borderRadius: 8,
  },
};
