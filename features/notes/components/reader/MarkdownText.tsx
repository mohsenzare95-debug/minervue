//features\notes\components\reader\MarkdownText.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ReactNode, CSSProperties } from "react";
import { renderNoteDescription } from "@/shared/icons/renderNoteDescription";
import type { NoteImage } from "@/shared/types/note";

/* ==========================================================
   SHARED IMAGE LIGHTBOX
   Used by MarkdownText and VolumePhotoArchive
========================================================== */

type ImageLightboxProps = {
  image: NoteImage | null;
  onClose: () => void;
};

export function NoteImageLightbox({
  image,
  onClose,
}: ImageLightboxProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [mobileScale, setMobileScale] = useState(1);
const [frameWidth, setFrameWidth] = useState<number | null>(null);
  const [lens, setLens] = useState<{
  left: number;
  top: number;
  width: number;
  height: number;
  backgroundSize: string;
  backgroundPosition: string;
} | null>(null);

  const imageRef = useRef<HTMLImageElement | null>(null);
useEffect(() => {
  if (!image) {
    setFrameWidth(null);
    return;
  }

  const img = imageRef.current;
  if (!img) return;

  const updateWidth = () => {
    const width = img.getBoundingClientRect().width;

    if (width > 0) {
      setFrameWidth(width);
    }
  };

  updateWidth();

  const observer = new ResizeObserver(updateWidth);

  observer.observe(img);

  return () => {
    observer.disconnect();
  };
}, [image]);
  const pinchStartDistance = useRef<number | null>(null);
  const pinchStartScale = useRef(1);

  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  /* Lock background scrolling and handle Escape */

  useEffect(() => {
    if (!image) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeRef.current();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [image]);

  /* Reset zoom when a different image is opened */

  useEffect(() => {
    setMobileScale(1);
    setLens(null);
    pinchStartDistance.current = null;
  }, [image]);

  /* Desktop: magnified square follows the mouse */

  const handlePointerMove = (
  event: React.PointerEvent<HTMLDivElement>
) => {
  if (event.pointerType !== "mouse") return;

  const img = imageRef.current;
  if (!img) return;

  const rect = img.getBoundingClientRect();

  const zoom = 2.5;

  const lensWidth = Math.min(170, rect.width);
  const lensHeight = Math.min(170, rect.height);

  const radiusX = lensWidth / 2;
  const radiusY = lensHeight / 2;

  // Actual mouse position inside the image
  const pointerX = Math.max(
    0,
    Math.min(rect.width, event.clientX - rect.left)
  );

  const pointerY = Math.max(
    0,
    Math.min(rect.height, event.clientY - rect.top)
  );

  // Keep the entire magnifier inside the image
  const lensX = Math.max(
    radiusX,
    Math.min(rect.width - radiusX, pointerX)
  );

  const lensY = Math.max(
    radiusY,
    Math.min(rect.height - radiusY, pointerY)
  );

  // Prevent empty areas when magnifying image edges
  const sampleX = Math.max(
    radiusX / zoom,
    Math.min(rect.width - radiusX / zoom, pointerX)
  );

  const sampleY = Math.max(
    radiusY / zoom,
    Math.min(rect.height - radiusY / zoom, pointerY)
  );

  // Position the magnified image inside the square
  const backgroundX = radiusX - sampleX * zoom;
  const backgroundY = radiusY - sampleY * zoom;

  setLens({
    left: lensX,
    top: lensY,
    width: lensWidth,
    height: lensHeight,
    backgroundSize: `${rect.width * zoom}px ${rect.height * zoom}px`,
    backgroundPosition: `${backgroundX}px ${backgroundY}px`,
  });
};

  /* Mobile: pinch-to-zoom */

  const handleTouchStart = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    if (event.touches.length !== 2) return;

    const first = event.touches[0];
    const second = event.touches[1];

    pinchStartDistance.current = Math.hypot(
      second.clientX - first.clientX,
      second.clientY - first.clientY
    );

    pinchStartScale.current = mobileScale;
  };

  const handleTouchMove = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    if (event.touches.length !== 2) return;
    if (pinchStartDistance.current === null) return;

    event.preventDefault();

    const first = event.touches[0];
    const second = event.touches[1];

    const currentDistance = Math.hypot(
      second.clientX - first.clientX,
      second.clientY - first.clientY
    );

    const ratio = currentDistance / pinchStartDistance.current;

    setMobileScale(
      Math.min(
        3,
        Math.max(1, pinchStartScale.current * ratio)
      )
    );
  };

  const handleTouchEnd = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    if (event.touches.length < 2) {
      pinchStartDistance.current = null;
    }
  };

  if (!image || !isMounted) return null;

  return createPortal(
    <div
      className="image-lightbox-overlay"
      onClick={onClose}
    >
      <div
        className="image-lightbox-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={image.title ?? image.alt ?? "Enlarged image"}
        onClick={(event) => event.stopPropagation()}
      >
        <div
  className="image-lightbox-frame"
  style={
    frameWidth
      ? { width: `${frameWidth}px` }
      : undefined
  }
>

          {/* IMAGE */}

          <div
            className="image-lightbox-image-area"
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setLens(null)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
          >
            <img
              ref={imageRef}
              className="image-lightbox-image"
              src={image.src}
              alt={image.alt ?? ""}
              draggable={false}
              style={{
                transform: `scale(${mobileScale})`,
              }}
            />

            {/* DESKTOP MAGNIFIER */}

            {lens && (
              <div
                className="image-lightbox-lens"
                style={{
  left: lens.left,
  top: lens.top,
  width: lens.width,
  height: lens.height,
  backgroundImage: `url("${image.src}")`,
  backgroundSize: lens.backgroundSize,
  backgroundPosition: lens.backgroundPosition,
}}
              />
            )}

            {/* CLOSE BUTTON */}

            <button
              type="button"
              className="image-lightbox-close"
              onClick={onClose}
              aria-label="Close image"
              title="Close"
            >
              ×
            </button>
          </div>

          {/* IMAGE CAPTION */}

          {(image.title || image.caption) && (
            <div className="image-lightbox-caption">

              {image.title && (
                <div className="image-lightbox-caption-title">
                  {image.title}
                </div>
              )}

              {image.caption && (
                <div className="image-lightbox-caption-text">
                  {image.caption}
                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </div>,
    document.body
  );
}

/* ==========================================================
   MARKDOWN TEXT
========================================================== */

export default function MarkdownText({
  children,
  style,
  inline = false,
  images = [],
}: {
  children: string;
  style?: CSSProperties;
  inline?: boolean;
  images?: NoteImage[];
}) {
  const [zoomedImage, setZoomedImage] =
    useState<NoteImage | null>(null);

  const closeImage = () => {
    setZoomedImage(null);
  };

  const markdownContent = children.replace(
    /\[\[image:([a-zA-Z0-9_-]+)\]\]/g,
    (_, imageId: string) => {
      const image = images.find((item) => item.id === imageId);

      if (!image) return "";

      return `![${image.alt ?? ""}](${image.src})`;
    }
  );

  return (
    <>
      <div
        style={{
          ...style,
          ...(inline ? styles.inline : {}),
        }}
      >
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            ...mdComponents,

            p: ({ children }) => (
              <p style={inline ? styles.inlineP : styles.p}>
                {renderMarkdownChildren(children)}
              </p>
            ),

            img: ({ src, alt }) => {
              const image = images.find(
                (item) => item.src === src
              );

              return (
                <figure
                  className="note-inline-image-figure"
                  style={styles.imageFigure}
                >
                  <button
                    type="button"
                    className="note-inline-image-button"
                    onClick={() => {
                      if (image) {
                        setZoomedImage(image);
                      }
                    }}
                    style={styles.imageButton}
                    aria-label="Enlarge image"
                  >
                    <img
                      className="note-inline-image"
                      src={src}
                      alt={alt ?? ""}
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                      style={styles.image}
                    />

                    {/* DECORATIVE MAGNIFIER ICON */}

                    <span
                      className="note-inline-image-zoom-hint"
                      aria-hidden="true"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="23"
                        height="23"
                        fill="none"
                      >
                        <circle
                          cx="10.8"
                          cy="10.8"
                          r="6.5"
                          stroke="currentColor"
                          strokeWidth="2"
                        />

                        <path
                          d="M16 16L21 21"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />

                        <path
                          d="M7.5 10.8H14 M10.75 7.55V14.05"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>

                  {image?.caption && (
                    <figcaption style={styles.imageCaption}>
                      {image.caption}
                    </figcaption>
                  )}
                </figure>
              );
            },
          }}
        >
          {markdownContent}
        </ReactMarkdown>
      </div>

      {/* SHARED LIGHTBOX */}

      <NoteImageLightbox
        image={zoomedImage}
        onClose={closeImage}
      />
    </>
  );
}

/* ==========================================================
   MARKDOWN COMPONENTS
========================================================== */

const mdComponents = {
  p: ({ children }: { children?: ReactNode }) => (
    <p style={styles.p}>
      {renderMarkdownChildren(children)}
    </p>
  ),

  ul: ({ children }: { children?: ReactNode }) => (
    <ul style={styles.ul}>{children}</ul>
  ),

  ol: ({ children }: { children?: ReactNode }) => (
    <ol style={styles.ol}>{children}</ol>
  ),

  li: ({ children }: { children?: ReactNode }) => (
    <li style={styles.li}>
      {renderMarkdownChildren(children)}
    </li>
  ),

  strong: ({ children }: { children?: ReactNode }) => (
    <strong style={styles.strong}>
      {renderMarkdownChildren(children)}
    </strong>
  ),

  em: ({ children }: { children?: ReactNode }) => (
    <em style={styles.em}>
      {renderMarkdownChildren(children)}
    </em>
  ),

  h1: ({ children }: { children?: ReactNode }) => (
    <h1 style={styles.h1}>
      {renderMarkdownChildren(children)}
    </h1>
  ),

  h2: ({ children }: { children?: ReactNode }) => (
    <h2 style={styles.h2}>
      {renderMarkdownChildren(children)}
    </h2>
  ),

  h3: ({ children }: { children?: ReactNode }) => (
    <h3 style={styles.h3}>
      {renderMarkdownChildren(children)}
    </h3>
  ),

  hr: () => <hr style={styles.hr} />,

  br: () => <br />,

  table: ({ children }: { children?: ReactNode }) => (
    <div style={styles.tableWrapper}>
      <table style={styles.table}>{children}</table>
    </div>
  ),

  thead: ({ children }: { children?: ReactNode }) => (
    <thead style={styles.thead}>{children}</thead>
  ),

  tbody: ({ children }: { children?: ReactNode }) => (
    <tbody>{children}</tbody>
  ),

  tr: ({ children }: { children?: ReactNode }) => (
    <tr style={styles.tr}>{children}</tr>
  ),

  th: ({ children }: { children?: ReactNode }) => (
    <th style={styles.th}>
      {renderMarkdownChildren(children)}
    </th>
  ),

  td: ({ children }: { children?: ReactNode }) => (
    <td style={styles.td}>
      {renderMarkdownChildren(children)}
    </td>
  ),
};

/* ==========================================================
   MARKDOWN → ICONS
========================================================== */

function renderMarkdownChildren(
  children: ReactNode
): ReactNode {
  if (typeof children === "string") {
    return renderNoteDescription(children);
  }

  if (Array.isArray(children)) {
    return children.map((child, index) => (
      <React.Fragment key={index}>
        {renderMarkdownChildren(child)}
      </React.Fragment>
    ));
  }

  return children;
}

/* ==========================================================
   STYLES
========================================================== */

const styles: Record<string, CSSProperties> = {
  p: {
    margin: "0 0 14px",
    lineHeight: 1.8,
  },

  ul: {
    margin: "8px 0 14px",
    paddingLeft: 22,
    lineHeight: 1.8,
  },

  ol: {
    margin: "8px 0 14px",
    paddingLeft: 22,
    lineHeight: 1.8,
  },

  li: {
    margin: "2px 0",
    lineHeight: 1.8,
  },

  strong: {
    fontWeight: 600,
    color: "#222",
  },

  em: {
    fontStyle: "italic",
  },

  h1: {
    fontSize: 20,
    lineHeight: 1.4,
    margin: "0 0 16px",
    fontWeight: 700,
  },

  h2: {
    fontSize: 18,
    lineHeight: 1.45,
    margin: "0 0 14px",
    fontWeight: 700,
  },

  h3: {
    fontSize: 16,
    lineHeight: 1.5,
    margin: "0 0 12px",
    fontWeight: 700,
  },

  hr: {
    border: "none",
    borderTop: "1px solid #ddd",
    margin: "18px 0",
  },

  inline: {
    display: "inline",
  },

  inlineP: {
    margin: 0,
    padding: 0,
    lineHeight: 1.4,
  },

  tableWrapper: {
    width: "100%",
    overflowX: "auto",
    margin: "18px 0 20px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: 13,
    lineHeight: 1.6,
    background: "#fff",
  },

  thead: {
    background: "#dce9e8",
  },

  tr: {
    borderBottom: "1px solid #d9d9d9",
  },

  th: {
    padding: "9px 10px",
    textAlign: "left",
    fontWeight: 600,
    color: "#12444b",
    border: "1px solid #cfd9d8",
  },

  td: {
    padding: "9px 10px",
    verticalAlign: "middle",
    border: "1px solid #d9d9d9",
    color: "#333",
  },

  imageFigure: {
    width: "100%",
    margin: "24px auto",
    textAlign: "center",
  },

  imageButton: {
    position: "relative",
    display: "block",
    width: "100%",
    padding: 0,
    border: "none",
    background: "transparent",
    cursor: "zoom-in",
  },

  image: {
    display: "block",
    width: "100%",
    maxWidth: 560,
    height: "auto",
    margin: "0 auto",
    boxSizing: "border-box",
    border: "9px solid #151515",
    borderRadius: 12,
    objectFit: "contain",
  },

  imageCaption: {
  maxWidth: 560,
  margin: "10px auto 0",
  fontSize: 13,
  lineHeight: 1.7,
  color: "#555",
  textAlign: "left",
},
};