"use client";

// Framer Motion concepts used here:
// - motion.div with animate + transition repeat: Infinity for infinite loop
// - Duplicate items trick to create seamless loop

import { motion } from "framer-motion";

const logos = [
  "Vercel", "Stripe", "Notion", "Linear", "Figma",
  "GitHub", "Slack", "Loom", "Retool", "Postman",
];

export default function LogoTicker() {
  return (
    <section className="py-16 overflow-hidden" style={{ borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)" }}>
      <p className="text-center text-sm font-medium mb-8" style={{ color: "var(--color-muted)" }}>
        Trusted by teams at the world&apos;s best companies
      </p>

      {/* Ticker wrapper — mask edges with gradient */}
      <div
        className="relative"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        {/* 
          Duplicate the logos array so when the first set scrolls off-screen, 
          the second set seamlessly fills in — creating an infinite loop effect
        */}
        <motion.div
          className="flex gap-16 w-max"
          animate={{ x: "-50%" }}
          transition={{ duration: 22, ease: "linear", repeat: Infinity }}
        >
          {[...logos, ...logos].map((logo, i) => (
            <div
              key={`${logo}-${i}`}
              className="text-lg font-semibold tracking-tight shrink-0"
              style={{ color: "rgba(255,255,255,0.2)" }}
            >
              {logo}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
