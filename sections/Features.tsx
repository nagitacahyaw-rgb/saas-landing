"use client";

// Framer Motion concepts used here:
// - whileInView: triggers animation when element enters viewport (scroll reveal)
// - whileHover: micro-interaction — card lifts slightly on hover
// - viewport: { once: true } — animation plays only once, not every time it enters
// - transition delay per card creates a "stagger" effect

import { useState } from "react";
import { motion } from "framer-motion";
import Tag from "@/components/Tag";

const features = [
  {
    icon: "⚡",
    title: "Blazing fast",
    description:
      "Everything responds instantly. No loading screens, no spinners — just a tool that keeps up with how fast you think.",
  },
  {
    icon: "🔁",
    title: "Real-time sync",
    description:
      "Your whole team sees changes the moment they happen. No refreshing, no conflicts, no 'did you see my update?'",
  },
  {
    icon: "🎯",
    title: "Smart priorities",
    description:
      "Flux learns from how your team works and surfaces what needs attention — so nothing important slips through.",
  },
  {
    icon: "🔗",
    title: "Deep integrations",
    description:
      "Connects with GitHub, Slack, Figma, and more. Work where you already are without jumping between tabs.",
  },
  {
    icon: "📊",
    title: "Powerful analytics",
    description:
      "See velocity, cycle time, and blockers at a glance. Understand how your team actually works.",
  },
  {
    icon: "🛡️",
    title: "Enterprise-grade security",
    description:
      "SOC 2 Type II, SSO, audit logs, and custom data residency. Your code and plans stay private.",
  },
];

// Separate card component so it can have its own hover state via useState
// (avoids direct DOM manipulation which can conflict with Framer Motion)
function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      // Scroll-triggered entrance, staggered by index
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.07 }}

      // Micro-interaction: slight lift on hover
      whileHover={{ y: -4, scale: 1.01 }}

      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}

      className="p-6 rounded-2xl cursor-default"
      style={{
        background:   "var(--color-surface)",
        border:       `1px solid ${hovered ? "rgba(163,230,53,0.3)" : "var(--color-border)"}`,
        transition:   "border-color 0.25s ease",
      }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4"
        style={{ background: "rgba(163,230,53,0.08)" }}
      >
        {feature.icon}
      </div>
      <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
      <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
        {feature.description}
      </p>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section className="py-28 px-6">
      <div className="container max-w-5xl mx-auto">
        <div className="flex justify-center mb-5">
          <Tag>Features</Tag>
        </div>
        <h2
          className="text-center font-bold leading-tight mb-4"
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#fff" }}
        >
          Everything your team needs
        </h2>
        <p
          className="text-center max-w-lg mx-auto mb-16 text-base leading-relaxed"
          style={{ color: "var(--color-muted)" }}
        >
          Built by engineers who were frustrated with existing tools.
          Every feature is intentional.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
