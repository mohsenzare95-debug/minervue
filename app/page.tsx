"use client";

import Link from "next/link";
import { Mail, Globe, Send } from "lucide-react";

import DeckList from "@/features/decks/components/DeckList";
import NoteList from "@/features/notes/components/NoteList";
import QuestionBankList from "@/features/question-bank/components/QuestionBankList";

import { decks } from "@/data/decks";
import { useDeckProgress } from "@/features/decks/hooks/useDeckProgress";

export default function Home() {
  const { getDeckProgress } = useDeckProgress();

  return (
    <div className="desktop-home">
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

      <section className="home-section home-notes-section">
        <h2 className="home-section-title">Interactive Notes</h2>
        <NoteList />
      </section>

      <section className="home-section home-decks-section">
        <h2 className="home-section-title">Flashcard Decks</h2>
        <DeckList decks={decks} getDeckProgress={getDeckProgress} />
      </section>

      <section className="home-section home-mcqs-section">
        <h2 className="home-section-title">MCQs</h2>
        <QuestionBankList />
      </section>

      {/* HOME FOOTER */}
      <footer className="home-footer">
        <div className="home-footer-main">
          <div className="home-footer-brand">
            <Link href="/" className="home-footer-logo">
              <span className="home-footer-logo-mark">V</span>
              <span>VisoSage</span>
            </Link>

            <p>
              A growing learning platform for ophthalmology residents
              and specialists.
            </p>
          </div>

          <div className="home-footer-socials">
            <a
              href="mailto:mohsenzare95@gmail.com"
              aria-label="Email"
              className="home-footer-social-link"
            >
              <Mail size={19} />
            </a>

            <a
              href="https://instagram.com/iceburgins"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="home-footer-social-link"
            >
<Globe size={19} />            </a>

            <a
              href="https://t.me/iceburgins"
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="home-footer-social-link"
            >
              <Send size={19} />
            </a>
          </div>
        </div>

        <div className="home-footer-bottom">
          <span>
            © {new Date().getFullYear()} VisoSage. All rights reserved.
          </span>

          <span>Ophthalmology Learning Platform</span>
        </div>
      </footer>
    </div>
  );
}