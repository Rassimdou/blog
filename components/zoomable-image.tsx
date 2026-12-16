"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface ZoomableImageProps {
  src: string;
  alt?: string;
  /** Classes for the inline (unzoomed) image. */
  className?: string;
}

/**
 * A post image that opens full-screen on click, so screenshots stay readable.
 *
 * The overlay goes through a portal on document.body: the article wraps images
 * in `overflow-hidden` containers, which would otherwise clip it.
 */
export function ZoomableImage({ src, alt, className }: ZoomableImageProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  // Natural size, so a small screenshot is not blown up into mush.
  const [natural, setNatural] = useState<{ w: number; h: number } | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => setMounted(true), []);

  // An image served from cache is already complete by the time React attaches
  // onLoad, so that handler never fires. Read the size directly on mount.
  useEffect(() => {
    const el = imgRef.current;
    if (el?.complete && el.naturalWidth) {
      setNatural({ w: el.naturalWidth, h: el.naturalHeight });
    }
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);

    // Hold the page still behind the overlay.
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close]);

  // Size by width, never past 2x the real pixels — beyond that it is just blur.
  // An explicit width is needed: max-width alone only ever caps, so a screenshot
  // smaller than the viewport would open at the size it already had on the page.
  // Sizing by height instead would make a tall screenshot *smaller* than it is
  // in the article column, which is the opposite of the point; tall images
  // scroll in the overlay instead.
  // The 600px floor is for phones: there, 90vw is the width the image already
  // had in the article, so without it a tap would magnify nothing. Above that
  // floor the overlay pans instead of fitting.
  const sizeCap = natural
    ? {
        width: `min(${natural.w * 2}px, max(90vw, 600px))`,
        height: "auto",
      }
    : { maxWidth: "90vw" };

  return (
    <>
      <img
        ref={imgRef}
        src={src}
        alt={alt || ""}
        className={`${className || ""} cursor-zoom-in`}
        loading="lazy"
        onLoad={(e) => {
          const img = e.currentTarget;
          if (img.naturalWidth) {
            setNatural({ w: img.naturalWidth, h: img.naturalHeight });
          }
        }}
        onClick={() => setOpen(true)}
      />

      {mounted &&
        open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={alt || "Enlarged image"}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-start gap-4 overflow-auto overscroll-contain bg-black/90 p-4 backdrop-blur-sm sm:p-8"
            onClick={close}
          >
            <button
              ref={closeRef}
              type="button"
              aria-label="Close"
              className="fixed right-4 top-4 z-10 rounded-md border border-white/20 bg-black/40 p-2 text-white/80 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              onClick={(e) => {
                e.stopPropagation();
                close();
              }}
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={src}
              alt={alt || ""}
              style={sizeCap}
              className="my-auto max-w-none shrink-0 cursor-zoom-out rounded-md shadow-2xl"
              onClick={(e) => {
                e.stopPropagation();
                close();
              }}
            />

            {alt && (
              <p className="max-w-3xl text-center text-sm text-white/70">{alt}</p>
            )}
          </div>,
          document.body,
        )}
    </>
  );
}
