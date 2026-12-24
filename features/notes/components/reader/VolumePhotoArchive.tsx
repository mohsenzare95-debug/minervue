"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";import type { NoteImage } from "@/shared/types/note";

export type VolumeArchiveItem = NoteImage & {
  archiveKey: string;
  chapterTitle: string;
  sectionTitle: string;
};

type Props = {
  images: VolumeArchiveItem[];
  selectedImageKey: string | null;
  onSelectImage: (key: string) => void;
};

export default function VolumePhotoArchive({
  images,
  selectedImageKey,
  onSelectImage,
}: Props) {
  const [zoomedImage, setZoomedImage] =
    useState<VolumeArchiveItem | null>(null);

    const [isMounted, setIsMounted] = useState(false);

const archiveRef = useRef<HTMLElement | null>(null);

const cardRefs = useRef<
  Record<string, HTMLButtonElement | null>
>({});

useEffect(() => {
  setIsMounted(true);
}, []);

// Scroll the archive to the currently selected image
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
}, [selectedImageKey]);

  return (
<aside
  ref={archiveRef}
  className="volume-photo-archive"
>
      {/* HEADER */}

      <div className="volume-photo-archive-header">
        <div className="volume-photo-archive-title">
          Volume Photo Archive
        </div>

        <div className="volume-photo-archive-count">
          {images.length}
        </div>
      </div>

      {/* IMAGE LIST */}

      {images.length === 0 ? (
        <div className="volume-photo-archive-empty">
          No images available in this volume.
        </div>
      ) : (
        <div className="volume-photo-archive-list">

          {images.map((image, index) => (
            <div
              className="volume-photo-archive-entry"
              key={image.archiveKey}
            >

              {/* CONNECTING HOOK */}

              <span
                className="volume-photo-archive-hook"
                aria-hidden="true"
              />

              {/* IMAGE CARD */}

              <button
                type="button"
                ref={(element) => {
  cardRefs.current[image.archiveKey] = element;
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

                <span className="volume-photo-archive-chapter-title">
                  {image.chapterTitle}
                </span>

              </button>

            </div>
          ))}

        </div>
      )}

      {/* IMAGE LIGHTBOX */}

      {zoomedImage && isMounted &&
  createPortal(
    <div
      className="volume-photo-lightbox"
      onClick={() => setZoomedImage(null)}
    >
      <div
        className="volume-photo-lightbox-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={zoomedImage.sectionTitle}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="volume-photo-lightbox-header">
          <span>
            {zoomedImage.sectionTitle}
          </span>

          <button
            type="button"
            className="volume-photo-lightbox-close"
            onClick={() => setZoomedImage(null)}
            aria-label="Close image"
          >
            ×
          </button>
        </div>

        <div className="volume-photo-lightbox-body">
          <img
            src={zoomedImage.src}
            alt={zoomedImage.alt ?? ""}
            draggable={false}
          />
        </div>
      </div>
    </div>,
    document.body
  )
}

    </aside>
  );
}