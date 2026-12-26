"use client";

import Link from "next/link";
import Image from "next/image";
import { notes } from "@/data/notes";

export default function NoteList() {
  return (
    <div style={styles.list}>
      {Object.entries(notes).map(([volumeKey, volume], index) => {
        const firstChapter = volume.chapters[0];
        const firstSection = firstChapter?.sections[0];

        if (!firstChapter || !firstSection) return null;

        const isFeatured = index === 0;

        return (
          <Link
            key={volumeKey}
            href={`/notes/${volumeKey}/${firstChapter.key}/${firstSection.slug}`}
            className={isFeatured ? "note-intro-card" : ""}
            style={styles.link}
          >
            <div style={styles.card}>
              <div style={styles.backPaper1} />
              <div style={styles.backPaper2} />

              {/* MAIN PAPER */}
              <div className="paper" style={styles.paper}>
                <div style={styles.clip}>
                  <div style={styles.clipInner} />
                </div>

                {/* IMAGE + TITLE */}
                <div className="left" style={styles.left}>
                  <div
                    className={isFeatured ? "note-intro-image" : undefined}
                    style={styles.iconWrap}
                  >
                    <Image
                      src={`/notes-icons/${volumeKey}.png`}
                      alt=""
                      width={360}
                      height={360}
                      draggable={false}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "inherit",
                      }}
                    />
                  </div>

                  <div className="divider" style={styles.divider} />

                  <div className="title" style={styles.title}>
                    {isFeatured ? "Retina" : volume.title}
                  </div>
                </div>

                {/* DESCRIPTION */}
                <div className="right" style={styles.right}>
                  <div className="description" style={styles.description}>
                    {isFeatured ? (
                      <div className="note-description-detailed">
                        <p className="note-intro-lead">
                          A comprehensive learning resource covering all 20
                          chapters of the AAO BCSC Retina volume.
                        </p>

                        <p className="note-intro-audience">
                          Designed for ophthalmology residents working to
                          master new concepts and prepare for board
                          examinations, practicing ophthalmologists seeking an
                          efficient way to review essential material, and
                          educators exploring more engaging teaching methods.
                        </p>

                        <div className="note-intro-features">
                          <div className="note-intro-feature">
                            <h3>
                              <span className="note-feature-symbol">◎</span>
                              Annotated Clinical Images
                            </h3>
                            <p>
                              Carefully selected and annotated fundus
                              photographs, OCT scans, angiography images, and
                              other imaging modalities, designed to highlight
                              important diagnostic findings.
                            </p>
                          </div>

                          <div className="note-intro-feature">
                            <h3>
                              <span className="note-feature-symbol">▤</span>
                              Comprehensive Conceptual Summaries
                            </h3>
                            <p>
                              Detailed topic reviews, explanations of
                              challenging concepts, and critical discussion of
                              inconsistencies, errors, and ambiguities in the
                              source material.
                            </p>
                          </div>

                          <div className="note-intro-feature">
                            <h3>
                              <span className="note-feature-symbol">?</span>
                              Practice Questions
                            </h3>
                            <p>
                              Original questions alongside selected
                              end-of-chapter BCSC questions, including
                              BoardVitals-style practice and Etiology Recall
                              exercises.
                            </p>
                          </div>

                          <div className="note-intro-feature">
                            <h3>
                              <span className="note-feature-symbol">↻</span>
                              Interactive Active Recall
                            </h3>
                            <p>
                              Fill-in-the-blank exercises targeting difficult,
                              high-yield facts and details that are
                              particularly easy to forget.
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p>
                          A focused review of high-yield and complex topics
                          from the AAO BCSC {volume.title} volume.
                        </p>

                        <ul>
                          <li>Concise, interactive topic summaries</li>
                          <li>Fill-in-the-blank exercises for active recall</li>
                          <li>High-yield MCQs with explanations</li>
                          <li>
                            Focused on key concepts for ophthalmology board
                            preparation
                          </li>
                        </ul>
                      </>
                    )}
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
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 13,
  },

  divider: {
    width: 34,
    height: 3,
    borderRadius: 999,
    background: "#dce9e8",
    marginBottom: 11,
  },

  title: {
    fontSize: 18,
    fontWeight: 500,
    color: "#12444b",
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
    color: "#596968",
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