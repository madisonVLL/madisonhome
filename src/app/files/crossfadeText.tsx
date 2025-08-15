"use client";
import { useEffect, useMemo, useState } from "react";
const adjectives: string[] = ["Madison", "Creative", "Detail Oriented", "Adaptable", "Optimistic", "a Polymath", "Persistent"]
const FADE_MS = 500; // crossfade duration

export default function RotatingAdjectives() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeBuffer, setActiveBuffer] = useState<0 | 1>(0);
  const [textA, setTextA] = useState(adjectives[0]);
  const [textB, setTextB] = useState<string>("");

  // Longest word for sizing (container will match this exactly)
  const longestWord = useMemo(
    () => adjectives.reduce((a, b) => (a.length >= b.length ? a : b), ""),
    []
  );

  useEffect(() => {
    const delay = currentIndex === 0 ? 5000 : 3000;

    const timer = setTimeout(() => {
      const next = (currentIndex + 1) % adjectives.length;

      // Put next word in the hidden layer, then flip
      if (activeBuffer === 0) {
        setTextB(adjectives[next]);
        setActiveBuffer(1);
      } else {
        setTextA(adjectives[next]);
        setActiveBuffer(0);
      }

      // Commit the index after the fade finishes
      const commit = setTimeout(() => setCurrentIndex(next), FADE_MS);
      return () => clearTimeout(commit);
    }, delay);

    return () => clearTimeout(timer);
  }, [currentIndex, activeBuffer]);

  return (
    <span className="relative inline-block align-middle m-2">
      {/* Absolutely-positioned crossfade layers fill the anchor's box */}
      <span
        className={[
          "absolute inset-0 w-full h-full",
          "flex items-center justify-center",
          "rounded-3xl bg-lily px-3 py-1 text-2xl text-white",
          "transition-opacity duration-500 ease-[cubic-bezier(.22,.61,.36,1)]",
          activeBuffer === 0 ? "opacity-100" : "opacity-0",
        ].join(" ")}
        aria-hidden={activeBuffer !== 0}
      >
        {textA}
      </span>

      <span
        className={[
          "absolute inset-0 w-full h-full",
          "flex items-center justify-center",
          "rounded-3xl bg-lily px-3 py-1 text-2xl text-white",
          "transition-opacity duration-500 ease-[cubic-bezier(.22,.61,.36,1)]",
          activeBuffer === 1 ? "opacity-100" : "opacity-0",
        ].join(" ")}
        aria-hidden={activeBuffer !== 1}
      >
        {textB}
      </span>

      {/* Invisible sizing anchor: sets the container’s exact width/height to the longest word */}
      <span className="invisible block rounded-3xl bg-lily px-3 py-1 text-2xl">
        {longestWord}
      </span>
    </span>
  );
}
