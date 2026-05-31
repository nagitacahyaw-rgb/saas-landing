"use client";

// Framer Motion concepts used here:
// - useScroll: tracks scroll position relative to a container
// - useTransform: maps scroll progress [0,1] to animation values (opacity)
// - MotionValue: a special Framer Motion value type passed between components
// - motion.span: each word is its own animated element
//
// IMPORTANT: useTransform must be called at the TOP LEVEL of a component,
// not inside a loop. That's why each word is its own <Word /> component.

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Tag from "@/components/Tag";

const INTRO_TEXT =
  "Flux replaces the scattered mess of tickets, docs, and chat threads with one fast, focused workspace. Your team ships features — not status updates.";

// Separate component for each word — so useTransform is called at component top level, not inside a loop.
// This is the CORRECT way to use hooks with dynamic data.
function Word({
  word,
  progress,
  start,
  end,
}: {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  // ✅ Called at top level of this component — follows Rules of Hooks
  const opacity = useTransform(progress, [start, end], [0.15, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.3em]">
      {word}
    </motion.span>
  );
}

export default function Introduction() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const words = INTRO_TEXT.split(" ");

  return (
    <section className="py-28 px-6" ref={containerRef}>
      <div className="container max-w-4xl mx-auto">
        <div className="flex justify-center mb-12">
          <Tag>Introduction</Tag>
        </div>

        <p className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight text-center">
          {words.map((word, i) => (
            // Pass scrollYProgress down as a prop — each Word calculates its own opacity
            <Word
              key={`${word}-${i}`}
              word={word}
              progress={scrollYProgress}
              start={i / words.length}
              end={(i + 1) / words.length}
            />
          ))}
        </p>
      </div>
    </section>
  );
}
