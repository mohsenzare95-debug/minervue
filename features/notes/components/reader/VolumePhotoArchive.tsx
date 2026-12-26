
"use client";

import React, { useEffect, useRef, useState } from "react";
import type { NoteImage } from "@/shared/types/note";
import { NoteImageLightbox } from "./MarkdownText";

export type VolumeArchiveItem = NoteImage & {
  archiveKey: string;
  chapterKey: string;
  chapterTitle: string;
  sectionTitle: string;
};

type Props = {
  images: VolumeArchiveItem[];
  selectedImageKey: string | null;
  onSelectImage: (key: string) => void;
};

type ChapterGroup = {
  chapterKey: string;
  chapterTitle: string;
  images: VolumeArchiveItem[];
};

export default function VolumePhotoArchive({
  images,
  selectedImageKey,
  onSelectImage,
}: Props) {
  const [zoomedImage, setZoomedImage] =
    useState<VolumeArchiveItem | null>(null);

  const [collapsedChapters, setCollapsedChapters] =
    useState<Record<string, boolean>>({});

  const archiveRef = useRef<HTMLElement | null>(null);

  const cardRefs = useRef<
    Record<string, HTMLButtonElement | null>
  >({});

  // Group images by chapter while preserving their original order
  const chapterGroups: ChapterGroup[] = [];

  images.forEach((image) => {
    let group = chapterGroups.find(
      (item) => item.chapterKey === image.chapterKey
    );

    if (!group) {
      group = {
        chapterKey: image.chapterKey,
        chapterTitle: image.chapterTitle,
        images: [],
      };

      chapterGroups.push(group);
    }

    group.images.push(image);
  });

  // Open the chapter containing the selected image
  useEffect(() => {
    if (!selectedImageKey) return;

    const selectedImage = images.find(
      (image) => image.archiveKey === selectedImageKey
    );

    if (!selectedImage) return;

    setCollapsedChapters((previous) => {
      if (!previous[selectedImage.chapterKey]) return previous;

      return {
        ...previous,
        [selectedImage.chapterKey]: false,
      };
    });
  }, [selectedImageKey, images]);

  // Scroll to the selected image
  useEffect(() => {
    if (!selectedImageKey) return;

    const container = archiveRef.current;
    const selectedCard = cardRefs.current[selectedImageKey];

    if (!container || !selectedCard) return;

    const containerRect = container.getBoundingClientRect();
    const cardRect = selectedCard.getBoundingClientRect();

    const targetTop =
      container.scrollTop +
      cardRect.top -
      containerRect.top -
      container.clientHeight / 2 +
      selectedCard.offsetHeight / 2;

    container.scrollTo({
      top: Math.max(0, targetTop),
      behavior: "smooth",
    });
  }, [selectedImageKey, collapsedChapters]);

  const toggleChapter = (chapterKey: string) => {
    setCollapsedChapters((previous) => ({
      ...previous,
      [chapterKey]: !previous[chapterKey],
    }));
  };

  const closeLightbox = () => {
    setZoomedImage(null);
  };

  return (
    <>
      <aside
        ref={archiveRef}
        className="volume-photo-archive"
      >
        {/* HEADER */}

        <div className="volume-photo-archive-header">
          <div className="volume-photo-archive-title">
            Volume Figures
          </div>

          <div className="volume-photo-archive-count">
            {images.length}
          </div>
        </div>

        {/* CHAPTER AND IMAGE TIMELINE */}

        {images.length === 0 ? (
          <div className="volume-photo-archive-empty">
            No images available in this volume.
          </div>
        ) : (
          <div className="volume-photo-archive-list">
            {chapterGroups.map((group) => {
              const isCollapsed =
                !!collapsedChapters[group.chapterKey];

              return (
                <div
                  className={`volume-photo-archive-chapter-group ${
                    isCollapsed ? "collapsed" : ""
                  }`}
                  key={group.chapterKey}
                >
                  {/* CHAPTER HEADING */}

                  <div className="volume-photo-archive-chapter-entry">
                    <button
                      type="button"
                      className="volume-photo-archive-chapter-button"
                      onClick={() =>
                        toggleChapter(group.chapterKey)
                      }
                      aria-expanded={!isCollapsed}
                    >
                      <span className="volume-photo-archive-chapter-name">
                        {group.chapterTitle}
                      </span>

                      <span
                        className={`volume-photo-archive-chapter-chevron ${
                          isCollapsed ? "" : "open"
                        }`}
                      />
                    </button>
                  </div>

                  {/* CHAPTER IMAGES */}

                  {!isCollapsed && (
                    <div className="volume-photo-archive-chapter-images">
                      {group.images.map((image) => (
                        <div
                          className="volume-photo-archive-entry"
                          key={image.archiveKey}
                        >
                          <span
                            className="volume-photo-archive-hook"
                            aria-hidden="true"
                          />

                          <button
                            type="button"
                            ref={(element) => {
                              cardRefs.current[image.archiveKey] =
                                element;
                            }}
                            className={`volume-photo-archive-card ${
                              selectedImageKey === image.archiveKey
                                ? "selected"
                                : ""
                            }`}
                            onClick={() => {
                              onSelectImage(image.archiveKey);
                              setZoomedImage(image);
                            }}
                            aria-pressed={
                              selectedImageKey === image.archiveKey
                            }
                          >
                            <span className="volume-photo-archive-image-frame">
                              <img
                                src={image.src}
                                alt={image.alt ?? ""}
                                draggable={false}
                                loading="lazy"
                                decoding="async"
                              />
                            </span>

                            <span className="volume-photo-archive-section-title">
                              {image.sectionTitle}
                            </span>

                            <span className="volume-photo-archive-caption">
                              {image.caption}
                            </span>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </aside>

      {/* THE SAME LIGHTBOX USED BY MARKDOWNTEXT */}

      <NoteImageLightbox
        image={zoomedImage}
        onClose={closeLightbox}
      />
    </>
  );
}
