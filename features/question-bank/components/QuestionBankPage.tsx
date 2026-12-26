
"use client";

import { useState, useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import { useRouter } from "next/navigation";

import MarkdownText from "@/features/notes/components/reader/MarkdownText";
import type { Question } from "@/shared/types/question";
import { questionBanks } from "@/data/question-bank/index";

import { useAuthSession } from "@/features/auth/hooks/useAuthSession";
import { SignInForm } from "@/features/auth/components/SignInForm";
import { SignUpForm } from "@/features/auth/components/SignUpForm";

const LONG_OPTION_WORD_LIMIT = 8;
const FREE_QUESTION_COUNT = 2;

/* =================================
   SHARED IN-MEMORY PROGRESS
================================= */

type QuestionBankProgress = {
  answersByChapter: Record<string, Record<number, number>>;
  currentQuestionByChapter: Record<string, number>;
};

const initialProgress: QuestionBankProgress = {
  answersByChapter: {},
  currentQuestionByChapter: {},
};

let progressState: QuestionBankProgress = initialProgress;

const progressListeners = new Set<() => void>();

function subscribeToProgress(listener: () => void) {
  progressListeners.add(listener);

  return () => {
    progressListeners.delete(listener);
  };
}

function getProgressSnapshot() {
  return progressState;
}

function getServerProgressSnapshot() {
  return initialProgress;
}

function notifyProgressListeners() {
  progressListeners.forEach((listener) => listener());
}

function saveQuestionAnswer(
  slug: string,
  questionIndex: number,
  answerIndex: number
) {
  const chapterAnswers =
    progressState.answersByChapter[slug] ?? {};

  if (chapterAnswers[questionIndex] === answerIndex) {
    return;
  }

  progressState = {
    ...progressState,
    answersByChapter: {
      ...progressState.answersByChapter,
      [slug]: {
        ...chapterAnswers,
        [questionIndex]: answerIndex,
      },
    },
  };

  notifyProgressListeners();
}

function saveCurrentQuestion(
  slug: string,
  questionIndex: number
) {
  if (
    progressState.currentQuestionByChapter[slug] === questionIndex
  ) {
    return;
  }

  progressState = {
    ...progressState,
    currentQuestionByChapter: {
      ...progressState.currentQuestionByChapter,
      [slug]: questionIndex,
    },
  };

  notifyProgressListeners();
}

/* =================================
   CHAPTER TITLES
================================= */

const chapterTitles: Record<string, string> = {
  "retina-anatomy": "Retina Anatomy",
  "retina-trauma": "Trauma",
  "retina-rd": "Retinal Detachment",
};

const chapterNavigationTitles: Record<string, string> = {
  "retina-anatomy": "Anatomy",
  "retina-trauma": "Trauma",
  "retina-rd": "Retinal Detachment",
};

/* Build chapter list directly from question data */

const chapterNavigationItems = Object.entries(questionBanks).map(
  ([chapterSlug, chapterQuestions], index) => ({
    slug: chapterSlug,

    title:
      chapterNavigationTitles[chapterSlug] ??
      chapterSlug
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" "),

    count: chapterQuestions.length,
    number: index + 1,
  })
);

/* =================================
   MAIN COMPONENT
================================= */

export default function QuestionBankPage({
  slug,
  questions,
}: {
  slug: string;
  questions: Question[];
}) {
  const router = useRouter();

  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  // Mobile chapter menu
  const [mobileChaptersOpen, setMobileChaptersOpen] = useState(false);

  const { user, loading } = useAuthSession();

  /* Subscribe to shared progress */

  const progress = useSyncExternalStore(
    subscribeToProgress,
    getProgressSnapshot,
    getServerProgressSnapshot
  );

  /* Restore this chapter's progress */

  const answers = progress.answersByChapter[slug] ?? {};

  const currentIndex = Math.min(
    Math.max(
      progress.currentQuestionByChapter[slug] ?? 0,
      0
    ),
    Math.max(questions.length - 1, 0)
  );

  const question = questions[currentIndex];

  const chapterTitle =
    chapterTitles[slug] ??
    slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  const isLocked =
    !loading && !user && currentIndex >= FREE_QUESTION_COUNT;

  const selected = answers[currentIndex] ?? null;
  const answered = selected !== null;

  const hasLongOption = question.options.some(
    (option) =>
      option.trim().split(/\s+/).length > LONG_OPTION_WORD_LIMIT
  );

  /* =================================
     QUESTION ACTIONS
  ================================= */

  const handleSelect = (index: number) => {
    if (answered || isLocked) return;

    saveQuestionAnswer(slug, currentIndex, index);
  };

  const handleGoToQuestion = (index: number) => {
    if (index < 0 || index >= questions.length) return;

    saveCurrentQuestion(slug, index);
  };

  const handlePrevious = () => {
    handleGoToQuestion(currentIndex - 1);
  };

  const handleNext = () => {
  if (!isLastQuestion) {
    handleGoToQuestion(currentIndex + 1);
    return;
  }

  if (nextChapter) {
    router.push(`/question-bank/${nextChapter.slug}`);
  }
};

  /* =================================
     CHAPTER NAVIGATION
  ================================= */

  const currentChapterIndex = chapterNavigationItems.findIndex(
  (chapter) => chapter.slug === slug
);

const nextChapter = chapterNavigationItems[currentChapterIndex + 1];

const isLastQuestion = currentIndex === questions.length - 1;

  const handleGoToChapter = (chapterSlug: string) => {
    setMobileChaptersOpen(false);

    if (chapterSlug === slug) return;

    router.push(`/question-bank/${chapterSlug}`);
  };

  const toggleMobileChapters = () => {
    setMobileChaptersOpen((previous) => !previous);
  };

  /* =================================
     AUTH ACTIONS
  ================================= */

  const openLogin = () => {
    setShowSignup(false);
    setShowLogin(true);
  };

  const openSignup = () => {
    setShowLogin(false);
    setShowSignup(true);
  };

  return (
    <main
      style={styles.page}
      onCopy={(e) => e.preventDefault()}
      onCut={(e) => e.preventDefault()}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div
        className="questionBankLayout"
        style={{
          ...styles.content,
          filter: isLocked ? "blur(5px)" : "none",
          pointerEvents: isLocked ? "none" : "auto",
          userSelect: "none",
          WebkitUserSelect: "none",
          WebkitTouchCallout: "none",
        }}
        aria-hidden={isLocked}
      >
        {/* CHAPTER HEADER */}

        <div
          className="questionBankHeader"
          style={styles.header}
        >
          <div style={styles.headerTop}>
            <button
              type="button"
              className="mobileChapterToggle"
              onClick={toggleMobileChapters}
              aria-expanded={mobileChaptersOpen}
              aria-controls="mobileChapterMenu"
            >
              <span style={styles.title}>{chapterTitle}</span>

              <span
                className={`mobileChapterArrow ${
                  mobileChaptersOpen ? "open" : ""
                }`}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M6 9L12 15L18 9"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>

            <div style={styles.counter}>
              Question {currentIndex + 1} of {questions.length}
            </div>
          </div>

          {/* MOBILE CHAPTER MENU */}

          <div
            id="mobileChapterMenu"
            className={`mobileChapterMenu ${
              mobileChaptersOpen ? "open" : ""
            }`}
          >
            <div className="mobileChapterMenuInner">
              <div className="mobileChapterMenuHeading">
                <span>Retina Chapters</span>
                <span className="mobileChapterMenuHint">
                  Select a chapter
                </span>
              </div>

              <div className="mobileChapterMenuList">
                {chapterNavigationItems.map((chapter) => {
                  const isCurrentChapter = chapter.slug === slug;

                  return (
                    <button
                      key={chapter.slug}
                      type="button"
                      className={`mobileChapterMenuItem ${
                        isCurrentChapter ? "active" : ""
                      }`}
                      onClick={() => handleGoToChapter(chapter.slug)}
                      aria-current={
                        isCurrentChapter ? "page" : undefined
                      }
                    >
                      <span className="mobileChapterMenuLabel">
                        <span className="mobileChapterMenuNumber">
                          {chapter.number}.
                        </span>

                        <span>{chapter.title}</span>

                        <span className="mobileChapterMenuCount">
                          {chapter.count} questions
                        </span>
                      </span>

                      {isCurrentChapter && (
                        <span className="mobileChapterMenuCheck">
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div style={styles.progressTrack}>
            <div
              style={{
                ...styles.progressFill,
                width: `${
                  ((currentIndex + 1) / questions.length) * 100
                }%`,
              }}
            />
          </div>
        </div>

        {/* RIGHT SIDEBAR */}

        <aside className="questionBankSidebar">

          {/* QUESTION NAVIGATOR */}

          <section
            className="questionBankNavigator"
            style={styles.navigator}
          >
            <div style={styles.navigatorHeader}>
              <div style={styles.navigatorTitle}>
                Question Navigator
              </div>

              <div style={styles.navigatorSummary}>
                {Object.keys(answers).length} / {questions.length} answered
              </div>
            </div>

            <div
              className="questionGrid"
              style={styles.questionGrid}
            >
              {questions.map((item, index) => {
                const hasAnswer = answers[index] !== undefined;

                const correct =
                  hasAnswer &&
                  answers[index] === item.correctAnswer;

                const isCurrent = currentIndex === index;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleGoToQuestion(index)}
                    aria-label={`Go to question ${index + 1}`}
                    aria-current={isCurrent ? "step" : undefined}
                    style={{
                      ...styles.questionNumber,
                      ...(hasAnswer
                        ? correct
                          ? styles.numberCorrect
                          : styles.numberWrong
                        : styles.numberUnanswered),
                      ...(isCurrent ? styles.numberCurrent : {}),
                    }}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>

            <div
              className="questionLegend"
              style={styles.legend}
            >
              <div style={styles.legendItem}>
                <span
                  style={{
                    ...styles.legendDot,
                    background: "#12444b",
                  }}
                />
                Current
              </div>

              <div style={styles.legendItem}>
                <span
                  style={{
                    ...styles.legendDot,
                    background: "#d8eee1",
                  }}
                />
                Correct
              </div>

              <div style={styles.legendItem}>
                <span
                  style={{
                    ...styles.legendDot,
                    background: "#f0dada",
                  }}
                />
                Incorrect
              </div>

              <div style={styles.legendItem}>
                <span
                  style={{
                    ...styles.legendDot,
                    background: "#fff",
                    border: "1px solid #ccc",
                  }}
                />
                Unanswered
              </div>
            </div>
          </section>

          {/* DESKTOP CHAPTER NAVIGATION */}

          <section className="questionBankChapters">
            <div className="questionBankChaptersHeading">
              Retina
            </div>

            <div className="questionBankChaptersList">
              {chapterNavigationItems.map((chapter) => {
                const isCurrentChapter = chapter.slug === slug;

                return (
                  <button
                    key={chapter.slug}
                    type="button"
                    className={`questionBankChapterButton ${
                      isCurrentChapter ? "active" : ""
                    }`}
                    onClick={() => handleGoToChapter(chapter.slug)}
                    aria-current={
                      isCurrentChapter ? "page" : undefined
                    }
                  >
                    <span className="questionBankChapterLabel">
                      <span className="questionBankChapterNumber">
                        {chapter.number}.
                      </span>

                      <span>{chapter.title}</span>

                      <span className="questionBankChapterCount">
                        ({chapter.count})
                      </span>
                    </span>

                    {isCurrentChapter && (
                      <span className="questionBankChapterIndicator">
                        <span className="questionBankChapterIndicatorArrow">
                          ›
                        </span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        </aside>

        {/* QUESTION CARD */}

        <section
          className="questionBankCard"
          style={styles.card}
        >
          <div style={styles.topic}>{question.topic}</div>

          <MarkdownText style={styles.question}>
            {question.question}
          </MarkdownText>

          {question.questionImage && (
            <img
              src={question.questionImage}
              alt=""
              draggable={false}
              style={styles.image}
            />
          )}

          {/* OPTIONS */}

          <div
            style={{
              ...styles.options,
              ...(hasLongOption ? styles.optionsVertical : {}),
            }}
          >
            {question.options.map((option, index) => {
              const isSelected = selected === index;
              const isCorrectAnswer = index === question.correctAnswer;

              const isWrong =
                answered && isSelected && !isCorrectAnswer;

              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleSelect(index)}
                  style={{
                    ...styles.option,

                    ...(answered && isCorrectAnswer
                      ? styles.correct
                      : {}),

                    ...(isWrong ? styles.wrong : {}),

                    ...(isSelected && !answered
                      ? styles.selected
                      : {}),
                  }}
                >
                  <span
                    style={{
                      ...styles.letter,

                      ...(answered && isCorrectAnswer
                        ? styles.correctLetter
                        : {}),

                      ...(isWrong ? styles.wrongLetter : {}),
                    }}
                  >
                    {answered && isCorrectAnswer
                      ? "✓"
                      : String.fromCharCode(65 + index)}
                  </span>

                  <div style={styles.optionText}>
                    <MarkdownText inline>{option}</MarkdownText>
                  </div>
                </button>
              );
            })}
          </div>

          {/* EXPLANATION */}

          {answered && (
            <div style={styles.explanation}>
              <div style={styles.explanationLine} />

              <div style={styles.explanationTitle}>
                Explanation
              </div>

              <MarkdownText style={styles.explanationText}>
                {question.explanation}
              </MarkdownText>
            </div>
          )}

          {/* PREVIOUS / NEXT */}

          <div style={styles.navigationButtons}>
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              style={{
                ...styles.previousButton,
                ...(currentIndex === 0
                  ? styles.navigationDisabled
                  : {}),
              }}
            >
              ← Previous
            </button>

            <button
  type="button"
  onClick={handleNext}
  disabled={isLastQuestion && !nextChapter}
  style={{
    ...styles.nextButton,
    ...(isLastQuestion && !nextChapter
      ? styles.navigationDisabled
      : {}),
  }}
>
  {isLastQuestion
    ? nextChapter
      ? "Next Chapter →"
      : "End of Question Bank"
    : "Next Question →"}
</button>
          </div>
        </section>
      </div>

      {/* SIGN-IN GATE */}

      {isLocked && (
        <div style={styles.gateOverlay}>
          <div style={styles.gateCard}>
            <div style={styles.gateIcon}>🔒</div>

            <div style={styles.gateTitle}>
              Continue practicing
            </div>

            <p style={styles.gateText}>
              Sign in or create a free account to continue answering
              questions in this question bank.
            </p>

            <button
              type="button"
              style={styles.gatePrimaryButton}
              onClick={openLogin}
            >
              Sign in
            </button>

            <button
              type="button"
              style={styles.gateSecondaryButton}
              onClick={openSignup}
            >
              Create an account
            </button>
          </div>
        </div>
      )}

      {showLogin && (
        <SignInForm
          message="Sign in to continue answering questions."
          onClose={() => setShowLogin(false)}
          onSwitchToSignup={openSignup}
        />
      )}

      {showSignup && (
        <SignUpForm
          message="Create an account to continue answering questions."
          onClose={() => setShowSignup(false)}
          onSwitchToSignin={openLogin}
        />
      )}

      {/* RESPONSIVE LAYOUT */}

      <style jsx>{`
        .questionBankSidebar {
          display: contents;
        }

        .questionBankChapters {
          display: none;
        }

        /* MOBILE CHAPTER TOGGLE */

        .mobileChapterToggle {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 0;
          border: none;
          background: transparent;
          color: inherit;
          cursor: pointer;
          text-align: left;
          -webkit-tap-highlight-color: transparent;
        }

        .mobileChapterArrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 27px;
          height: 27px;
          flex-shrink: 0;
          border-radius: 7px;
          background: #e8f0ef;
          color: #12444b;
          transition:
            transform 0.2s ease,
            background 0.2s ease;
        }

        .mobileChapterArrow.open {
          transform: rotate(180deg);
          background: #dce9e8;
        }

        /* MOBILE CHAPTER MENU */

        .mobileChapterMenu {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          margin-top: 0;
          transition:
            grid-template-rows 0.25s ease,
            opacity 0.2s ease,
            margin-top 0.25s ease;
        }

        .mobileChapterMenu.open {
          grid-template-rows: 1fr;
          opacity: 1;
          margin-top: 14px;
        }

        .mobileChapterMenuInner {
          min-height: 0;
          overflow: hidden;
          border: 1px solid transparent;
          border-radius: 9px;
          background: #f7faf9;
          transition: border-color 0.2s ease;
        }

        .mobileChapterMenu.open .mobileChapterMenuInner {
          border-color: #dce9e8;
        }

        .mobileChapterMenuHeading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 13px 14px 11px;
          color: #12444b;
          font-size: 12px;
          font-weight: 750;
          border-bottom: 1px solid #e8efee;
        }

        .mobileChapterMenuHint {
          color: #849391;
          font-size: 10px;
          font-weight: 500;
        }

        .mobileChapterMenuList {
          display: flex;
          flex-direction: column;
          padding: 5px;
        }

        .mobileChapterMenuItem {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          width: 100%;
          min-height: 43px;
          padding: 9px 10px;
          border: none;
          border-radius: 7px;
          background: transparent;
          color: #526565;
          text-align: left;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition:
            background 0.15s ease,
            color 0.15s ease;
        }

        .mobileChapterMenuItem.active {
          background: #e5efed;
          color: #12444b;
          font-weight: 750;
        }

        .mobileChapterMenuLabel {
          display: flex;
          align-items: baseline;
          gap: 8px;
          min-width: 0;
        }

        .mobileChapterMenuNumber {
          flex-shrink: 0;
          color: #829594;
          font-size: 11px;
          font-weight: 600;
        }

        .mobileChapterMenuCount {
          flex-shrink: 0;
          margin-left: 2px;
          color: #899393;
          font-size: 10px;
          font-weight: 500;
        }

        .mobileChapterMenuCheck {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 21px;
          height: 21px;
          flex-shrink: 0;
          border-radius: 6px;
          background: #d1e3df;
          color: #12444b;
          font-size: 12px;
          font-weight: 800;
        }

        /* DESKTOP */

        @media (min-width: 768px) {
          .questionBankLayout {
            display: grid;
            grid-template-columns: minmax(0, 1fr) 250px;
            grid-template-areas:
              "header sidebar"
              "card sidebar";
            align-items: start;
            column-gap: 24px;
            max-width: 1400px;
            margin: 0 auto;
          }

          .questionBankHeader {
            grid-area: header;
            min-width: 0;
          }

          .mobileChapterToggle {
            cursor: default;
          }

          .mobileChapterArrow {
            display: none;
          }

          .mobileChapterMenu {
            display: none;
          }

          .questionBankSidebar {
            grid-area: sidebar;
            display: flex;
            flex-direction: column;
            gap: 16px;
            position: sticky;
            top: 100px;
            align-self: start;
            max-height: calc(100vh - 120px);
            overflow-y: auto;
            min-width: 0;
            scrollbar-width: thin;
            scrollbar-color: rgba(18, 68, 75, 0.25) transparent;
          }

          .questionBankSidebar::-webkit-scrollbar {
            width: 5px;
          }

          .questionBankSidebar::-webkit-scrollbar-thumb {
            background: rgba(18, 68, 75, 0.22);
            border-radius: 10px;
          }

          .questionBankNavigator {
            margin-bottom: 0 !important;
            padding: 18px 14px !important;
          }

          .questionBankNavigator :global(.questionGrid) {
            grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
            gap: 9px !important;
          }

          .questionBankNavigator :global(.questionLegend) {
            flex-direction: column;
            gap: 10px;
          }

          .questionBankChapters {
            display: block;
            width: 100%;
            box-sizing: border-box;
            padding: 17px 14px 14px;
            background: #fff;
            border: 1px solid #e5e9e8;
            border-radius: 8px;
          }

          .questionBankChaptersHeading {
            margin: 0 0 12px;
            padding: 0 8px 11px;
            border-bottom: 1px solid #edf1f0;
            color: #12444b;
            font-size: 15px;
            font-weight: 750;
          }

          .questionBankChaptersList {
            display: flex;
            flex-direction: column;
            gap: 3px;
          }

          .questionBankChapterButton {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            width: 100%;
            min-height: 40px;
            padding: 8px 9px;
            border: none;
            border-radius: 7px;
            background: transparent;
            color: #526565;
            text-align: left;
            font-size: 13px;
            font-weight: 500;
            line-height: 1.5;
            cursor: pointer;
            transition:
              background 0.15s ease,
              color 0.15s ease;
          }

          .questionBankChapterButton:hover {
            background: #f2f6f5;
            color: #12444b;
          }

          .questionBankChapterButton.active {
            background: #eaf2f1;
            color: #12444b;
            font-weight: 750;
          }

          .questionBankChapterLabel {
            display: flex;
            align-items: baseline;
            gap: 7px;
            min-width: 0;
          }

          .questionBankChapterNumber {
            flex-shrink: 0;
            color: #829594;
            font-size: 11px;
            font-weight: 600;
          }

          .questionBankChapterCount {
            flex-shrink: 0;
            color: #899393;
            font-size: 11px;
            font-weight: 500;
          }

          .questionBankChapterButton.active .questionBankChapterCount {
            color: #68817e;
          }

          .questionBankChapterIndicator {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 20px;
            height: 20px;
            flex-shrink: 0;
            border-radius: 5px;
            background: #dce9e8;
          }

          .questionBankChapterIndicatorArrow {
            color: #12444b;
            font-size: 19px;
            line-height: 1;
          }

          .questionBankCard {
            grid-area: card;
            min-width: 0;
          }
        }
      `}</style>
    </main>
  );
}

/* =================================
   STYLES
================================= */

const styles: Record<string, CSSProperties> = {
  page: {
    width: "100%",
    boxSizing: "border-box",
    position: "relative",
  },

  content: {
    width: "100%",
    transition: "filter .2s ease",
  },

  header: {
    marginBottom: 18,
  },

  headerTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    flexWrap: "wrap",
  },

  title: {
    fontSize: 22,
    fontWeight: 600,
    color: "#222",
  },

  counter: {
    fontSize: 12,
    color: "#777",
  },

  progressTrack: {
    width: "100%",
    height: 5,
    background: "#e7e7e7",
    borderRadius: 999,
    overflow: "hidden",
    marginTop: 12,
  },

  progressFill: {
    height: "100%",
    background: "#12444b",
    borderRadius: 999,
    transition: "width .2s ease",
  },

  navigator: {
    width: "100%",
    boxSizing: "border-box",
    padding: "16px 18px",
    marginBottom: 18,
    background: "#fff",
    border: "1px solid #e5e9e8",
    borderRadius: 8,
  },

  navigatorHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },

  navigatorTitle: {
    fontSize: 13,
    fontWeight: 700,
    color: "#12444b",
  },

  navigatorSummary: {
    fontSize: 11,
    color: "#777",
  },

  questionGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(8, minmax(0, 1fr))",
    gap: 8,
  },

  questionNumber: {
    width: "100%",
    aspectRatio: "1 / 1",
    minWidth: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 7,
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all .15s ease",
  },

  numberUnanswered: {
    background: "#fff",
    color: "#555",
    border: "1px solid #d5dada",
  },

  numberCorrect: {
    background: "#d8eee1",
    color: "#24613b",
    border: "1px solid #b9ddc7",
  },

  numberWrong: {
    background: "#f0dada",
    color: "#963d3d",
    border: "1px solid #e6bebe",
  },

  numberCurrent: {
    outline: "2px solid #12444b",
    outlineOffset: 2,
    fontWeight: 800,
  },

  legend: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px 18px",
    marginTop: 14,
  },

  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    fontSize: 10,
    color: "#777",
  },

  legendDot: {
    width: 9,
    height: 9,
    borderRadius: 3,
    boxSizing: "border-box",
  },

  card: {
    width: "100%",
    boxSizing: "border-box",
    padding: "24px 20px 24px",
    background: "#dce9e8",
    borderRadius: 8,
    color: "#222",
  },

  topic: {
    width: "fit-content",
    margin: "0 auto 24px",
    padding: "6px 14px",
    background: "#12444b",
    color: "#fff",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: "0.2px",
  },

  question: {
    fontSize: 15,
    lineHeight: 1.8,
    color: "#222",
    marginBottom: 20,
  },

  image: {
    display: "block",
    width: "100%",
    maxWidth: 360,
    height: "auto",
    margin: "0 auto 22px",
    border: "8px solid #151515",
    borderRadius: 8,
    boxSizing: "border-box",
  },

  options: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: 8,
    width: "100%",
  },

  optionsVertical: {
    gridTemplateColumns: "1fr",
  },

  option: {
    position: "relative",
    width: "100%",
    minWidth: 0,
    minHeight: 58,
    padding: "8px 12px",
    boxSizing: "border-box",
    border: "2px dashed #111",
    borderRadius: 8,
    background: "#dce9e8",
    color: "#12444b",
    display: "flex",
    alignItems: "center",
    gap: 10,
    cursor: "pointer",
    fontSize: 14,
    lineHeight: 1.5,
    textAlign: "left",
    overflow: "hidden",
    transition: "all .18s ease",
  },

  selected: {
    background: "#c9dddb",
    border: "2px solid #12444b",
  },

  letter: {
    flexShrink: 0,
    width: 22,
    height: 22,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    background: "#12444b",
    color: "#fff",
    fontSize: 10,
    fontWeight: 600,
    lineHeight: 1,
  },

  optionText: {
    flex: 1,
    minWidth: 0,
    maxWidth: "100%",
    fontSize: 14,
    lineHeight: 1.4,
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    overflowWrap: "anywhere",
    wordBreak: "break-word",
  },

  correct: {
    background: "#12444b",
    border: "2px solid #12444b",
    color: "#fff",
    boxShadow: "0 4px 12px rgba(18,68,75,.18)",
  },

  correctLetter: {
    background: "#fff",
    color: "#12444b",
    border: "none",
  },

  wrong: {
    background: "#202020",
    border: "2px solid #111",
    color: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,.18)",
  },

  wrongLetter: {
    background: "#fff",
    color: "#222",
    border: "1px solid #fff",
    boxSizing: "border-box",
  },

  explanation: {
    marginTop: 24,
    paddingTop: 16,
    fontSize: 14,
    lineHeight: 1.7,
    color: "#405052",
  },

  explanationLine: {
    width: "100%",
    height: 2,
    background: "#12444b",
    borderRadius: 999,
    marginBottom: 14,
  },

  explanationTitle: {
    color: "#12444b",
    fontWeight: 700,
    fontSize: 12,
    letterSpacing: "0.4px",
    textTransform: "uppercase",
    marginBottom: 6,
  },

  explanationText: {
    color: "#405052",
    fontSize: 13,
    lineHeight: 1.7,
  },

  navigationButtons: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginTop: 24,
  },

  previousButton: {
    border: "1px solid #12444b",
    borderRadius: 8,
    padding: "10px 16px",
    background: "transparent",
    color: "#12444b",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
  },

  nextButton: {
    border: "none",
    borderRadius: 8,
    padding: "10px 16px",
    background: "#12444b",
    color: "#fff",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
  },

  navigationDisabled: {
    opacity: 0.35,
    cursor: "default",
  },

  gateOverlay: {
    position: "fixed",
    inset: 0,
    zIndex: 1000,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    boxSizing: "border-box",
    background: "rgba(255,255,255,0.25)",
    backdropFilter: "blur(5px)",
    WebkitBackdropFilter: "blur(5px)",
  },

  gateCard: {
    width: "100%",
    maxWidth: 380,
    padding: "32px 26px",
    boxSizing: "border-box",
    borderRadius: 12,
    background: "#fff",
    border: "1px solid #dce9e8",
    boxShadow: "0 12px 40px rgba(0,0,0,0.16)",
    textAlign: "center",
  },

  gateIcon: {
    fontSize: 28,
    marginBottom: 12,
  },

  gateTitle: {
    color: "#12444b",
    fontSize: 21,
    fontWeight: 700,
    marginBottom: 12,
  },

  gateText: {
    color: "#555",
    fontSize: 14,
    lineHeight: 1.7,
    margin: "0 0 22px",
  },

  gatePrimaryButton: {
    display: "block",
    width: "100%",
    minHeight: 44,
    border: "none",
    borderRadius: 8,
    background: "#12444b",
    color: "#fff",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    marginBottom: 10,
  },

  gateSecondaryButton: {
    display: "block",
    width: "100%",
    minHeight: 44,
    border: "1px solid #12444b",
    borderRadius: 8,
    background: "#fff",
    color: "#12444b",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
  },
};
