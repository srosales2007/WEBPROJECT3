"use client";

import { useEffect, useMemo, useState } from "react";

const GLYPHS = "ASTRACTRL0123456789/*<>-";

export function ScrambleText({
  text,
  className,
  pace = 32,
}: {
  text: string;
  className?: string;
  pace?: number;
}) {
  const [frame, setFrame] = useState(text);
  const indexes = useMemo(() => Array.from({ length: text.length }, (_, index) => index), [text]);

  useEffect(() => {
    let reveal = 0;
    const interval = window.setInterval(() => {
      reveal += 1;
      const next = indexes
        .map((index) => {
          if (text[index] === " ") {
            return " ";
          }

          if (index < reveal) {
            return text[index];
          }

          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");

      setFrame(next);

      if (reveal >= text.length) {
        window.clearInterval(interval);
      }
    }, pace);

    return () => window.clearInterval(interval);
  }, [indexes, pace, text]);

  return <span className={className}>{frame}</span>;
}
