"use client";

// Framer Motion concepts used here:
// - motion.div: animated version of a regular div
// - initial / animate / transition: entrance animation sequence
// - drag: makes an element freely draggable (the Easter egg)
// - whileDrag: animation that plays while element is being dragged
// - whileHover / whileTap: button micro-interactions

import { motion } from "framer-motion";

// The draggable Easter egg card — visitors can drag it around the page
function DraggableCard() {
  return (
    <motion.div
      drag                        // enables free drag in any direction
      dragMomentum={false}        // no "sliding" after release — stops immediately
      whileDrag={{ scale: 1.04, cursor: "grabbing" }}
      className="absolute select-none"
      style={{ top: "22%", right: "6%", cursor: "grab" }}
    >
      <div
        className="w-52 rounded-2xl p-4 text-sm shadow-2xl"
        style={{
          background: "var(--color-surface)",
          border: "1px solid var(--color-border)",
        }}
      >
        <div className="flex items-center gap-2 mb-3">
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
            style={{ background: "var(--color-lime)", color: "#000" }}
          >
            F
          </div>
          <span className="text-white/80 font-medium text-xs">flux</span>
          <span className="ml-auto text-white/30 text-xs">⋯</span>
        </div>
        <p className="text-white/40 text-xs mb-2">Sprint 14 · In progress</p>
        <div className="space-y-1.5">
          {["Design system update", "API rate limiting", "Mobile gestures"].map(
            (task, i) => (
              <div key={task} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-sm border border-white/20"
                  style={{
                    background: i === 0 ? "var(--color-lime)" : "transparent",
                  }}
                />
                <span className="text-white/60 text-xs">{task}</span>
              </div>
            )
          )}
        </div>
        <p className="text-white/25 text-xs mt-3 text-center italic">
          drag me around ↖↗
        </p>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-16 px-6">
      {/* Ambient background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(129,140,248,0.15) 0%, transparent 70%)",
        }}
      />

      {/* Easter egg — try dragging this! */}
      <DraggableCard />

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="inline-flex items-center gap-2 border border-white/10 rounded-full px-4 py-1.5 text-sm text-white/60">
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: "var(--color-lime)" }}
          />
          Flux 2.0 is here — read the announcement
        </div>
      </motion.div>

      {/* Headline — staggered entrance */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-center font-bold leading-tight mb-6 max-w-4xl"
        style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", color: "#fff" }}
      >
        Ship faster,{" "}
        <span style={{ color: "var(--color-lime)" }}>together.</span>
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-center text-lg max-w-xl mx-auto mb-10 leading-relaxed"
        style={{ color: "var(--color-muted)" }}
      >
        Flux is the project management tool built for modern engineering teams.
        Beautiful, fast, and actually enjoyable to use.
      </motion.p>

      {/* CTA buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-col sm:flex-row items-center gap-4"
      >
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="px-7 py-3 rounded-full font-semibold text-sm text-black"
          style={{ background: "var(--color-lime)" }}
        >
          Get started for free
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="px-7 py-3 rounded-full text-sm font-medium border"
          style={{
            borderColor: "var(--color-border)",
            color: "var(--color-ink)",
          }}
        >
          View demo →
        </motion.button>
      </motion.div>

      {/* Bottom fade to next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: `linear-gradient(to top, var(--color-bg), transparent)`,
        }}
      />
    </section>
  );
}
