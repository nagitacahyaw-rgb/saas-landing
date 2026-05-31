"use client";

// Framer Motion concepts used here:
// - useAnimate hook: gives programmatic control over animations
// - useRef: stores animation instance for dynamic speed control
// - useEffect: starts the animation on mount
// - useState: tracks hover state to change animation speed
// - group hover: Tailwind group class for color transition on hover

import { useEffect, useRef, useState } from "react";
import { useAnimate } from "framer-motion";

const CTA_WORDS = [
  "Ship faster", "·", "Close tickets", "·", "Fewer meetings",
  "·", "Hit deadlines", "·", "Move together", "·",
];

export default function CallToAction() {
  const [scope, animate] = useAnimate();
  const animationRef = useRef<{ speed: number } | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Start the infinite scrolling animation on mount
  useEffect(() => {
    const startAnimation = async () => {
      const anim = await animate(
        scope.current,
        { x: "-50%" },
        { duration: 25, ease: "linear", repeat: Infinity }
      );
      // Save animation reference so we can control speed dynamically
      animationRef.current = anim as unknown as { speed: number };
    };
    startAnimation();
  }, [animate, scope]);

  // Change animation speed based on hover state
  useEffect(() => {
    if (!animationRef.current) return;
    // Slow down to 40% speed on hover, full speed on leave
    animationRef.current.speed = isHovered ? 0.4 : 1;
  }, [isHovered]);

  return (
    <section
      className="py-28 overflow-hidden"
      style={{ borderTop: "1px solid var(--color-border)" }}
    >
      {/* 
        group: Tailwind group class — used to change child colors on hover
        The text changes from muted to lime when hovered
      */}
      <div
        className="group cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ cursor: "pointer" }}
      >
        {/* Animate wrapper — ref attached to scope from useAnimate */}
        <div
          ref={scope}
          className="flex gap-8 items-center w-max"
          style={{ paddingRight: "32px" }}
        >
          {/* Duplicate for seamless loop */}
          {[...CTA_WORDS, ...CTA_WORDS].map((word, i) => (
            <span
              key={i}
              className="text-5xl md:text-6xl font-bold shrink-0 transition-colors duration-500 group-hover:text-lime-400"
              style={{
                color: word === "·" ? "var(--color-muted)" : "rgba(255,255,255,0.15)",
                fontSize: word === "·" ? "2rem" : undefined,
              }}
            >
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* CTA card below the scrolling text */}
      <div className="flex flex-col items-center text-center mt-16 px-6">
        <h2
          className="font-bold mb-4"
          style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", color: "#fff" }}
        >
          Ready to actually ship?
        </h2>
        <p className="max-w-md mb-8 text-base leading-relaxed" style={{ color: "var(--color-muted)" }}>
          Join thousands of engineering teams who switched to Flux and never looked back.
          Free to start, no credit card required.
        </p>
        <button
          className="px-8 py-3.5 rounded-full font-semibold text-sm text-black"
          style={{ background: "var(--color-lime)" }}
        >
          Start for free — it&apos;s fast
        </button>
        <p className="text-xs mt-4" style={{ color: "var(--color-muted)" }}>
          Free up to 5 members · No credit card needed
        </p>
      </div>
    </section>
  );
}
