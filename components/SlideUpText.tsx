"use client";

import { useEffect, useRef } from "react";

interface SlideUpTextProps {
  text: string;
  className?: string;
}

export default function SlideUpText({
  text,
  className = "",
}: SlideUpTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";

    Array.from(text).forEach((char, index) => {
      const span = document.createElement("span");

      span.textContent = char;
      span.className = "slide-up-char";
      span.style.animationDelay = `${index * 50}ms`;

      container.appendChild(span);
    });

    return () => {
      container.innerHTML = "";
    };
  }, [text]);

  return (
    <div
      ref={containerRef}
      className={className}
      aria-label={text}
    />
  );
}
