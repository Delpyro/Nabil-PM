"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const items = [
  { id: "work", index: "01", label: "Selected Work" },
  { id: "experience", index: "02", label: "Experience" },
  { id: "projects", index: "03", label: "Other Projects" },
  { id: "toolkit", index: "04", label: "Toolkit" },
  { id: "education", index: "05", label: "Education" },
  { id: "certificates", index: "06", label: "Certificates" },
];

export function TableOfContents() {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { 
        // Trigger when the element crosses the middle of the screen
        rootMargin: "-40% 0px -40% 0px" 
      }
    );

    items.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Offset slightly if needed, but smooth scroll is usually fine
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="hidden xl:flex fixed right-10 top-1/2 -translate-y-1/2 flex-col gap-5 z-40">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => scrollTo(item.id)}
          className="group relative flex items-center justify-end"
          aria-label={`Scroll to ${item.label}`}
        >
          {/* Tooltip label */}
          <span className="absolute right-8 opacity-0 -translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 label-mono text-[10px] whitespace-nowrap text-ink-soft pointer-events-none">
            {item.label}
          </span>
          {/* Number indicator */}
          <span
            className={cn(
              "label-mono text-xs transition-colors duration-300",
              activeId === item.id 
                ? "text-gold font-bold scale-110" 
                : "text-hairline hover:text-ink-soft"
            )}
          >
            {item.index}
          </span>
        </button>
      ))}
    </div>
  );
}
