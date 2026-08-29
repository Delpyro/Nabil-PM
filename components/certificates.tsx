"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SectionIndex } from "@/components/section-index";
import { certificates } from "@/lib/content";

type SelectedCert = { name: string; image: string };

export function Certificates() {
  const [selected, setSelected] = useState<SelectedCert | null>(null);

  // Close on Escape + lock background scroll while open
  useEffect(() => {
    if (!selected) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };

    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selected]);

  return (
    <section id="certificates" className="bg-paper-alt px-6 pt-20 pb-16 sm:px-12 sm:pt-28 sm:pb-24 lg:pl-40 lg:pr-24 relative">
      <SectionIndex index="06" label="Licenses & Certifications" />

      <ul className="mt-10 max-w-3xl divide-y divide-hairline">
        {certificates.map((cert) => (
          <li key={cert.name} className="py-5 first:pt-0 last:pb-0 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h3 className="font-display text-lg tracking-tight text-ink">
                {cert.name}
              </h3>
              <p className="text-sm leading-relaxed text-ink-soft mt-1">
                {cert.issuer}
              </p>
            </div>
            <div className="flex items-center gap-4 mt-2 sm:mt-0 shrink-0">
              <span className="label-mono">{cert.year}</span>

              {"url" in cert && cert.url && (
                
                <a  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  className="label-mono text-[11px] underline decoration-hairline underline-offset-4 hover:text-navy hover:decoration-navy transition-colors"
                >
                  Verify ↗
                </a>
              )}

              {"image" in cert && cert.image && (
                <button
                  onClick={() => setSelected({ name: cert.name, image: cert.image! })}
                  className="label-mono text-[11px] underline decoration-hairline underline-offset-4 hover:text-navy hover:decoration-navy transition-colors cursor-pointer"
                >
                  View ↗
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>

      {/* Lightbox Modal rendered via Portal to escape CSS transform bounds */}
      {selected && typeof document !== "undefined" && createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-ink/90 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative flex max-h-full w-full max-w-3xl flex-col border border-hairline bg-paper animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header: caption + close, always inside the card */}
            <div className="flex items-center justify-between border-b border-hairline px-4 py-3 shrink-0">
              <p className="label-mono text-ink truncate pr-4">{selected.name}</p>
              <button
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="label-mono text-[11px] tracking-widest text-ink-soft hover:text-navy transition-colors cursor-pointer shrink-0"
              >
                CLOSE ✕
              </button>
            </div>

            {/* Scrollable image area, height-bounded so it never overflows the viewport */}
            <div className="overflow-auto p-3 sm:p-4">
              <img
                src={selected.image}
                alt={selected.name}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}