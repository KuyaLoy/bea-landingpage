"use client";

import { useEffect, useRef, useState } from "react";

interface SplitRevealTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  style?: React.CSSProperties;
  immediate?: boolean;
}

export function SplitRevealText({
  text,
  as: Tag = "h2",
  className = "",
  style,
  immediate = false,
}: SplitRevealTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.documentElement.classList.add("js");
    setHydrated(true);
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    if (immediate) {
      setVisible(false);
      const timer = window.setTimeout(() => setVisible(true), 60);
      return () => window.clearTimeout(timer);
    }

    const el = ref.current;
    if (!el) return;

    setVisible(false);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const words = text.split(" ");

  return (
    <Tag
      ref={ref as React.RefObject<HTMLHeadingElement>}
      className={className}
      style={style}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block">
          <span
            className={`split-word ${
              hydrated && !visible ? "split-word-hidden" : "split-word-visible"
            }`}
            style={{
              transitionDelay: visible ? `${Math.min(index * 55, 440)}ms` : "0ms",
            }}
          >
            {word}
          </span>
          {index < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
}
