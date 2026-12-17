"use client";

import React, { useState, useEffect } from "react";
import { ChevronsDownIcon } from "@/components/ui/Icons";

interface ScrollHintProps {
  visible: boolean;
}

export default function ScrollHint({ visible }: ScrollHintProps) {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const onScroll = () => {
      setHasScrolled(window.scrollY > 120);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [visible]);

  const handleScrollDown = () => {
    window.scrollBy({
      top: Math.round(window.innerHeight * 0.8),
      behavior: "smooth",
    });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={handleScrollDown}
      className={`scroll-hint ${hasScrolled ? "scroll-hint-hidden" : ""}`}
      aria-label="Scroll down to view full wedding invitation"
    >
      <span className="scroll-cue-capsule" aria-hidden="true">
        <i className="scroll-cue-dot" />
      </span>
      <span className="scroll-hint-label">SCROLL DOWN</span>
      <ChevronsDownIcon size={15} className="scroll-hint-arrow" />
    </button>
  );
}
