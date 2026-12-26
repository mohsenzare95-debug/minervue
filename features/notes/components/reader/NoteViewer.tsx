//notes\components\reader\NoteViewer.tsx
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import type { Note, NoteVolume } from "@/shared/types/note";
import NoteHeader from "./NoteHeader";
import NotePageRenderer from "./NotePageRenderer";
import VolumePhotoArchive, {
  type VolumeArchiveItem,
} from "./VolumePhotoArchive";
import { useAuthSession } from "@/features/auth/hooks/useAuthSession";
import { SignInForm } from "@/features/auth/components/SignInForm";
import { SignUpForm } from "@/features/auth/components/SignUpForm";
const GUEST_NOTE_PAGE_LIMIT = 3;
const GUEST_NOTE_PAGES_STORAGE_KEY = "visosage_guest_note_pages_v1";
export default function NoteViewer({
  note,
  chapters,
  volumeSlug,
  chapterSlug,
  currentSectionSlug,
}: {
  note: Note;
  chapters: Note[];
  volumeSlug: string;
  chapterSlug: string;
  currentSectionSlug: string;
}) {
  const router = useRouter();
  const { user, loading } = useAuthSession();

  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [guestPreviewReady, setGuestPreviewReady] = useState(false);
const [viewedPageKeys, setViewedPageKeys] = useState<string[]>([]);
  const [isChapterOpen, setIsChapterOpen] = useState(true);
  const [isMobileTocOpen, setIsMobileTocOpen] = useState(false);

const goToSection = (slug: string) => {
  router.push(`/notes/${volumeSlug}/${chapterSlug}/${slug}`);
};

  const currentSectionIndex = note.sections.findIndex(
    (item) => item.slug === currentSectionSlug
  );

  const section = note.sections[currentSectionIndex];


// Collect all images from every chapter in this volume
const archiveImages: VolumeArchiveItem[] = chapters.flatMap(
  (chapter) =>
    chapter.sections.flatMap((item) =>
      (item.images ?? []).map((image) => ({
        ...image,
        archiveKey: `${chapter.key}:${item.slug}:${image.id}`,
        chapterKey: chapter.key,
        chapterTitle: chapter.title,
        sectionTitle: item.title,
      }))
    )
);


// Default image of the currently selected section
const initialImageKey =
  section?.images?.[0]
    ? `${note.key}:${section.slug}:${section.images[0].id}`
    : null;

// Currently selected archive image
const [selectedImageKey, setSelectedImageKey] =
  useState<string | null>(initialImageKey);

// Select the first image whenever the section changes
useEffect(() => {
  setSelectedImageKey(initialImageKey);
}, [initialImageKey]);

// Load previously viewed guest pages from localStorage
useEffect(() => {
  let savedPages: string[] = [];

  try {
    const storedValue = window.localStorage.getItem(
      GUEST_NOTE_PAGES_STORAGE_KEY
    );

    if (storedValue) {
      const parsedValue = JSON.parse(storedValue);

      if (Array.isArray(parsedValue)) {
        savedPages = parsedValue.filter(
          (item): item is string => typeof item === "string"
        );
      }
    }
  } catch (error) {
    console.error("Could not load guest reading history:", error);
  }

  setViewedPageKeys(savedPages);
  setGuestPreviewReady(true);
}, []);


// Record the pages made available to a guest
useEffect(() => {
  if (loading || user || !guestPreviewReady || !section) {
    return;
  }

  const nextViewedPages = new Set(viewedPageKeys);

  let remainingSlots = Math.max(
    0,
    GUEST_NOTE_PAGE_LIMIT - nextViewedPages.size
  );

  section.pages.forEach((page) => {
    const pageKey = `${volumeSlug}:${chapterSlug}:${currentSectionSlug}:${page.id}`;

    if (nextViewedPages.has(pageKey)) {
      return;
    }

    if (remainingSlots > 0) {
      nextViewedPages.add(pageKey);
      remainingSlots--;
    }
  });

  const updatedPages = Array.from(nextViewedPages);

  if (updatedPages.length !== viewedPageKeys.length) {
    setViewedPageKeys(updatedPages);

    try {
      window.localStorage.setItem(
        GUEST_NOTE_PAGES_STORAGE_KEY,
        JSON.stringify(updatedPages)
      );
    } catch (error) {
      console.error("Could not save guest reading history:", error);
    }
  }
}, [
  loading,
  user,
  guestPreviewReady,
  section,
  volumeSlug,
  chapterSlug,
  currentSectionSlug,
  viewedPageKeys,
]);

  if (!section) {
  return null;
}

const isFirstSection = currentSectionIndex === 0;
const isLastSection = currentSectionIndex === note.sections.length - 1;
const currentChapterIndex = chapters.findIndex(
  (chapter) => chapter.key === chapterSlug
);

const nextChapter =
  currentChapterIndex >= 0
    ? chapters[currentChapterIndex + 1]
    : undefined;

const nextChapterFirstSection = nextChapter?.sections[0];

const isAtEndOfVolume =
  isLastSection && !nextChapterFirstSection;

// Create a unique identifier for each content page
const getPageAccessKey = (pageId: string) =>
  `${volumeSlug}:${chapterSlug}:${currentSectionSlug}:${pageId}`;


// Determine which pages are available to the current user
const allowedPageKeys = new Set<string>();

if (user) {
  // Logged-in users can access all pages
  section.pages.forEach((page) => {
    allowedPageKeys.add(getPageAccessKey(page.id));
  });
} else {
  // Guests can access previously viewed pages
  const previouslyViewed = new Set(viewedPageKeys);

  let remainingSlots = Math.max(
    0,
    GUEST_NOTE_PAGE_LIMIT - previouslyViewed.size
  );

  section.pages.forEach((page) => {
    const pageKey = getPageAccessKey(page.id);

    if (previouslyViewed.has(pageKey)) {
      allowedPageKeys.add(pageKey);
      return;
    }

    if (remainingSlots > 0) {
      allowedPageKeys.add(pageKey);
      remainingSlots--;
    }
  });
}


// Separate accessible and locked pages
const visiblePages = section.pages.filter((page) =>
  allowedPageKeys.has(getPageAccessKey(page.id))
);

const lockedPages = section.pages.filter(
  (page) => !allowedPageKeys.has(getPageAccessKey(page.id))
);


// Wait until authentication and guest history are checked
const canRenderNoteContent =
  !loading && (Boolean(user) || guestPreviewReady);


// Show the login gate only when a guest has locked pages
const isLocked =
  canRenderNoteContent &&
  !user &&
  lockedPages.length > 0;

  const goNext = () => {
  if (isLastSection) {
    if (!nextChapterFirstSection || !nextChapter) return;

    router.push(
      `/notes/${volumeSlug}/${nextChapter.key}/${nextChapterFirstSection.slug}`
    );

    return;
  }

  const nextSection = note.sections[currentSectionIndex + 1];

  if (!nextSection) return;

  router.push(
    `/notes/${volumeSlug}/${chapterSlug}/${nextSection.slug}`
  );
};

  const goPrevious = () => {
  if (isFirstSection) return;

  const previousSection = note.sections[currentSectionIndex - 1];

  router.push(
    `/notes/${volumeSlug}/${chapterSlug}/${previousSection.slug}`
  );
};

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
  className="notes-reader-page"
  style={styles.page}
      onContextMenu={(e) => e.preventDefault()}
      onCopy={(e) => e.preventDefault()}
      onCut={(e) => e.preventDefault()}
    >
      <div className="notes-desktop-layout">

  
{/* Mobile TOC Button */}
<div className="notes-mobile-toc-bar">
  <button
    type="button"
    className="notes-mobile-toc-trigger"
    onClick={() => setIsMobileTocOpen(true)}
  >
    <span>Table of Contents</span>
    <span>☰</span>
  </button>
</div>

{/* Mobile TOC Menu */}
{isMobileTocOpen && (
  <div
    className="notes-mobile-toc-overlay"
    onClick={() => setIsMobileTocOpen(false)}
  >
    <div
      className="notes-mobile-toc-drawer"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="notes-mobile-toc-header">
        <span>Retina</span>

        <button
          type="button"
          className="notes-mobile-toc-close"
          onClick={() => setIsMobileTocOpen(false)}
        >
          ×
        </button>
      </div>

      <div className="notes-mobile-toc-list">
        {chapters.map((chapter, index) => {
          const isCurrentChapter = chapter.key === chapterSlug;
          const isOpen = isCurrentChapter && isChapterOpen;

          return (
            <div className="notes-toc-chapter" key={chapter.key}>
              <button
                type="button"
                className="notes-toc-chapter-button"
                onClick={() => {
                  if (isCurrentChapter) {
                    setIsChapterOpen((prev) => !prev);
                  } else {
                    setIsMobileTocOpen(false);
                    router.push(
                      `/notes/${volumeSlug}/${chapter.key}/${chapter.sections[0].slug}`
                    );
                  }
                }}
              >
                <span className="notes-toc-chapter-label">
                  <span className="notes-toc-chapter-number">
                    {chapter.chapter ?? index + 1}.
                  </span>
                  <span>{chapter.title}</span>
                </span>

                <span
                  className={`notes-toc-chevron ${isOpen ? "open" : ""}`}
                />
              </button>

              {isOpen && (
                <div className="notes-toc-sections">
                  {chapter.sections.map((item) => (
                    <button
                      key={item.slug}
                      type="button"
                      className={`notes-toc-section ${
                        item.slug === currentSectionSlug ? "active" : ""
                      }`}
                      onClick={() => {
                        setIsMobileTocOpen(false);
                        router.push(
                          `/notes/${volumeSlug}/${chapter.key}/${item.slug}`
                        );
                      }}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  </div>
)}

{/* Desktop TOC */}
<aside className="notes-toc">

  <div className="notes-toc-heading">
    Retina
  </div>

  {chapters.map((chapter, index) => {
    const isCurrentChapter = chapter.key === chapterSlug;
    const isOpen = isCurrentChapter && isChapterOpen;

    return (
      <div className="notes-toc-chapter" key={chapter.key}>
        <button
          type="button"
          className="notes-toc-chapter-button"
          onClick={() => {
            if (isCurrentChapter) {
              setIsChapterOpen((prev) => !prev);
            } else {
              router.push(
                `/notes/${volumeSlug}/${chapter.key}/${chapter.sections[0].slug}`
              );
            }
          }}
          aria-expanded={isOpen}
        >
          <span className="notes-toc-chapter-label">
            <span className="notes-toc-chapter-number">
              {chapter.chapter ?? index + 1}.
            </span>
            <span>{chapter.title}</span>
          </span>

          <span
            className={`notes-toc-chevron ${isOpen ? "open" : ""}`}
          />
        </button>

        {isOpen && (
          <div className="notes-toc-sections">
            {chapter.sections.map((item) => (
              <button
                key={item.slug}
                type="button"
                className={`notes-toc-section ${
                  item.slug === currentSectionSlug ? "active" : ""
                }`}
                onClick={() =>
                  router.push(
                    `/notes/${volumeSlug}/${chapter.key}/${item.slug}`
                  )
                }
              >
                {item.title}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  })}

</aside>


 {/* Note Reader */}
<div style={styles.readerWrapper}>

  <div style={styles.backPaper1} />
  <div style={styles.backPaper2} />

  <div style={styles.paper}>

    <div style={styles.headerBox}>
      <NoteHeader title={note.title} subtitle={section.title} />
    </div>

    <div style={styles.contentFrame}>
      <div style={styles.contentScroll}>

        {!canRenderNoteContent ? (
          <div
            style={{
              padding: "40px 0",
              textAlign: "center",
              color: "#899393",
              fontSize: 13,
            }}
          >
            Loading notes...
          </div>
        ) : (
          <>
            {visiblePages.map((page) => (
              <div key={page.id} style={styles.sectionPage}>
                <NotePageRenderer
                  page={page}
                  images={section.images}
                />
              </div>
            ))}

            {lockedPages.length > 0 && (
              <div style={styles.lockedContent}>
                <div
                  style={{
                    ...styles.lockedPages,
                    filter: isLocked ? "blur(5px)" : "none",
                    pointerEvents: isLocked ? "none" : "auto",
                    userSelect: isLocked ? "none" : "auto",
                  }}
                  aria-hidden={isLocked}
                >
                  {lockedPages.map((page) => (
                    <div key={page.id} style={styles.sectionPage}>
                      <NotePageRenderer
                        page={page}
                        images={section.images}
                      />
                    </div>
                  ))}
                </div>

                {isLocked && (
                  <div style={styles.gateOverlay}>
                    <div style={styles.gateCard}>
                      <div style={styles.gateTitle}>
                        Continue reading
                      </div>

                      <p style={styles.gateText}>
                        You have reached the free reading limit.
                        Create a free account or sign in to continue
                        exploring VisoSage notes.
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
              </div>
            )}
          </>
        )}

      </div>
    </div>

    <div style={styles.sectionNavigation}>
      <button
        type="button"
        onClick={goPrevious}
        disabled={isFirstSection}
        style={{
          ...styles.sectionButton,
          opacity: isFirstSection ? 0.25 : 1,
          cursor: isFirstSection ? "default" : "pointer",
        }}
        aria-label="Previous section"
      >
        <span style={styles.sectionArrow}>←</span>
        <span style={styles.sectionButtonText}>
          {isFirstSection
            ? "Previous"
            : note.sections[currentSectionIndex - 1].title}
        </span>
      </button>

      <button
  type="button"
  onClick={goNext}
  disabled={isAtEndOfVolume}
  style={{
    ...styles.sectionButton,
    opacity: isAtEndOfVolume ? 0.25 : 1,
    cursor: isAtEndOfVolume ? "default" : "pointer",
  }}
  aria-label={
    isLastSection
      ? nextChapterFirstSection
        ? "Next chapter"
        : "End of volume"
      : "Next section"
  }
>
  <span style={styles.sectionButtonText}>
    {isLastSection
      ? nextChapterFirstSection
        ? "Next Chapter"
        : "End of Volume"
      : note.sections[currentSectionIndex + 1].title}
  </span>

  <span style={styles.sectionArrow}>→</span>
</button>
    </div>

  </div>
</div>
        {/* Volume Photo Archive */}
      <VolumePhotoArchive
        images={archiveImages}
        selectedImageKey={selectedImageKey}
        onSelectImage={setSelectedImageKey}
      />
      </div>

      

      {showLogin && (
        <SignInForm
          message="Sign in to continue reading these notes."
          onClose={() => setShowLogin(false)}
          onSwitchToSignup={openSignup}
        />
      )}

      {showSignup && (
        <SignUpForm
          message="Create an account to continue reading these notes."
          onClose={() => setShowSignup(false)}
          onSwitchToSignin={openLogin}
        />
      )}
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
  width: "100%",
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  paddingBottom: 60,
  fontFamily: "sans-serif",
  userSelect: "none",
  WebkitUserSelect: "none",
  WebkitTouchCallout: "none",
},

  readerWrapper: {
    position: "relative",
    width: "100%",
  maxWidth: "none",
  },

  backPaper1: {
    position: "absolute",
    inset: "8px 10px 0 10px",
    background: "#f5f5f5",
    borderRadius: 5,
  },

  backPaper2: {
    position: "absolute",
    inset: "4px 5px 0 5px",
    background: "#fafafa",
    borderRadius: 5,
  },

  paper: {
    position: "relative",
    minHeight: "calc(100vh - 80px)",
    background: "#fff",
    borderRadius: 5,
    boxShadow: "0 4px 18px rgba(0,0,0,0.08)",
    overflow: "hidden",
    paddingBottom: 62,
  },

  headerBox: {
    paddingBottom: 0,
  },

  contentFrame: {
    position: "relative",
    width: "100%",
  },

  contentScroll: {
    width: "100%",
    boxSizing: "border-box",
    padding: "0 28px 30px",
  },

  sectionPage: {
    width: "100%",
    boxSizing: "border-box",
    marginBottom: 2,
  },

  lockedContent: {
    position: "relative",
    marginTop: 2,
    minHeight: 320,
  },

  lockedPages: {
    width: "100%",
    transition: "filter .2s ease",
  },

  gateOverlay: {
    position: "absolute",
    inset: 0,
    zIndex: 2,
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "48px 12px 24px",
    boxSizing: "border-box",
    background: "rgba(255,255,255,0.42)",
    backdropFilter: "blur(2px)",
    WebkitBackdropFilter: "blur(2px)",
  },

  gateCard: {
    width: "100%",
    maxWidth: 360,
    padding: "28px 24px",
    boxSizing: "border-box",
    borderRadius: 12,
    background: "#fff",
    border: "1px solid #dce9e8",
    boxShadow: "0 12px 36px rgba(0,0,0,0.13)",
    textAlign: "center",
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

  sectionNavigation: {
    position: "absolute",
    left: 28,
    right: 28,
    bottom: 12,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,
  },

  sectionButton: {
    minWidth: 150,
    maxWidth: "42%",
    minHeight: 42,
    padding: "0 16px",
    border: "none",
    borderRadius: 8,
    background: "#12444b",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: "0.1px",
    transition: "opacity .15s ease",
    boxSizing: "border-box",
  },

  sectionButtonText: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },

  sectionArrow: {
    flexShrink: 0,
    fontSize: 18,
    fontWeight: 300,
    lineHeight: 1,
  },

  arrow: {
    width: 42,
    height: 42,
    border: "none",
    background: "transparent",
    color: "#12444b",
    fontSize: 28,
    fontWeight: 300,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 0,
    transition: "opacity .15s ease",
  },
};
