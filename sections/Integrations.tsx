"use client";

// Framer Motion concepts used here:
// - Two motion.div columns that scroll in OPPOSITE directions independently
// - animate y with repeat: Infinity, repeatType: "loop"
// - Column 1 scrolls UP, Column 2 scrolls DOWN — creates visual depth
// - twMerge pattern for className merging (className prop)

import { motion } from "framer-motion";
import Tag from "@/components/Tag";

export type IntegrationType = {
  name: string;
  icon: string;
  description: string;
};

const integrations: IntegrationType[] = [
  { name: "GitHub",    icon: "🐙", description: "Link PRs to issues automatically" },
  { name: "Figma",     icon: "🎨", description: "Embed designs directly in tickets" },
  { name: "Slack",     icon: "💬", description: "Get notified where your team is" },
  { name: "Vercel",    icon: "▲",  description: "See deploys alongside your work" },
  { name: "Linear",    icon: "⭕",  description: "Import existing issues easily" },
  { name: "Notion",    icon: "📝", description: "Link docs to your projects" },
  { name: "Stripe",    icon: "💳", description: "Track payment-related issues" },
  { name: "Postman",   icon: "📬", description: "Connect API tests to features" },
];

// Reusable animating column component
// Props: items list + direction (up or down) + optional className
function IntegrationColumn({
  items,
  direction,
  className,
}: {
  items: IntegrationType[];
  direction: "up" | "down";
  className?: string;
}) {
  // Duplicate items for seamless loop (same trick as logo ticker)
  const doubled = [...items, ...items];

  return (
    <div className={`overflow-hidden ${className ?? ""}`} style={{ height: "420px" }}>
      <motion.div
        className="flex flex-col gap-3"
        animate={{ y: direction === "up" ? "-50%" : "0%" }}
        initial={{ y: direction === "up" ? "0%" : "-50%" }}
        transition={{ duration: 18, ease: "linear", repeat: Infinity }}
      >
        {doubled.map((item, i) => (
          <div
            key={`${item.name}-${i}`}
            className="flex items-center gap-3 p-4 rounded-2xl shrink-0"
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              width: "220px",
            }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-lg shrink-0"
              style={{ background: "rgba(255,255,255,0.06)" }}
            >
              {item.icon}
            </div>
            <div>
              <p className="text-sm font-medium text-white">{item.name}</p>
              <p className="text-xs leading-tight" style={{ color: "var(--color-muted)" }}>
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Integrations() {
  // Split integrations into two halves for the two columns
  const half = Math.ceil(integrations.length / 2);
  const col1 = integrations.slice(0, half);
  const col2 = integrations.slice(half);

  return (
    <section className="py-28 px-6" style={{ borderTop: "1px solid var(--color-border)" }}>
      <div className="container max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Tag>Integrations</Tag>
            <h2
              className="font-bold leading-tight mt-5 mb-4"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", color: "#fff" }}
            >
              Works with every tool your team already uses
            </h2>
            <p className="text-base leading-relaxed mb-6" style={{ color: "var(--color-muted)" }}>
              Flux connects with the tools you rely on, so your workflow stays
              intact. One-click integrations, no engineering required.
            </p>
            <button
              className="px-6 py-2.5 rounded-full text-sm font-medium border transition-colors"
              style={{ borderColor: "var(--color-border)", color: "var(--color-ink)" }}
            >
              Browse all integrations →
            </button>
          </motion.div>

          {/* Two independently animating columns */}
          <div className="flex gap-3 justify-center overflow-hidden">
            {/* Column 1 — scrolls UP */}
            <IntegrationColumn items={col1} direction="up" />
            {/* Column 2 — scrolls DOWN — hidden on mobile */}
            <IntegrationColumn items={col2} direction="down" className="hidden md:block" />
          </div>

        </div>
      </div>
    </section>
  );
}
