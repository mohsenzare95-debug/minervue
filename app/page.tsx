
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import DeckList from "@/features/decks/components/DeckList";
import NoteList from "@/features/notes/components/NoteList";
import QuestionBankList from "@/features/question-bank/components/QuestionBankList";

import { decks } from "@/data/decks";
import { useDeckProgress } from "@/features/decks/hooks/useDeckProgress";

export default function Home() {
  const router = useRouter();
  const { getDeckProgress } = useDeckProgress();

  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const handleViewportChange = () => {
      if (mediaQuery.matches) {
        setIsDesktop(true);
      } else {
        setIsDesktop(false);
        router.replace("/deck");
      }
    };

    handleViewportChange();

    mediaQuery.addEventListener("change", handleViewportChange);

    return () => {
      mediaQuery.removeEventListener("change", handleViewportChange);
    };
  }, [router]);

  if (!isDesktop) return null;

  return (
    <div className="desktop-home">

      {/* HERO SECTION */}

      <section className="home-hero">
        <div className="home-hero-content">

          <span className="home-hero-eyebrow">
            OPHTHALMOLOGY LEARNING PLATFORM
          </span>

          <h1>
            Welcome to <span>VisoSage</span>
          </h1>

          <p className="home-hero-description">
            A growing educational platform built for ophthalmologists.
            Explore carefully curated learning resources designed to
            support your clinical knowledge and board exam preparation.
          </p>

          <div className="home-hero-features">

            <div className="home-hero-feature">
              <span className="home-hero-feature-number">01</span>
              <div>
                <h3>Human-authored Flashcards</h3>
                <p>
                  Expertly prepared study cards, created without
                  AI-generated content.
                </p>
              </div>
            </div>

            <div className="home-hero-feature">
              <span className="home-hero-feature-number">02</span>
              <div>
                <h3>Interactive Notes</h3>
                <p>
                  Concise, interactive summaries based on BCSC
                  and Kanski.
                </p>
              </div>
            </div>

            <div className="home-hero-feature">
              <span className="home-hero-feature-number">03</span>
              <div>
                <h3>MCQs & Board Preparation</h3>
                <p>
                  BoardVitals question banks and practice tests
                  designed for ophthalmology board preparation.
                </p>
              </div>
            </div>

          </div>

          <div className="home-hero-footer">
            <span className="home-hero-free">
              Currently free to access
            </span>

            <span className="home-hero-signup">
              Email registration required
            </span>
          </div>

        </div>
      </section>

      {/* INTERACTIVE NOTES - FIRST */}

      <section className="home-section home-notes-section">
        <h2 className="home-section-title">Interactive Notes</h2>
        <NoteList />
      </section>

      {/* FLASHCARD DECKS - SECOND */}

      <section className="home-section home-decks-section">
        <h2 className="home-section-title">Flashcard Decks</h2>
        <DeckList
          decks={decks}
          getDeckProgress={getDeckProgress}
        />
      </section>

      {/* MCQS - THIRD */}

      <section className="home-section home-mcqs-section">
        <h2 className="home-section-title">MCQs</h2>
        <QuestionBankList />
      </section>

    </div>
  );
}
