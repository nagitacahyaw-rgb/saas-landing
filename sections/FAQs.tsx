"use client";

// Framer Motion concepts used here:
// - AnimatePresence: animates elements when they're removed from the DOM
// - motion.div with height animation for smooth expand/collapse
// - useState to track which FAQ is open

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Tag from "@/components/Tag";

const faqs = [
  {
    question: "How is Flux different from Jira or Linear?",
    answer:
      "Flux is designed to be fast first. Every action feels instant because we built our own sync engine from scratch. Think of it as Linear's simplicity with Jira's depth — without either one's frustrations.",
  },
  {
    question: "Can I migrate from my existing tool?",
    answer:
      "Yes. We have one-click imports from Linear, Jira, GitHub Issues, Notion databases, and CSV. Most teams are fully migrated in under a day. Our support team helps with complex migrations for free.",
  },
  {
    question: "How does pricing work?",
    answer:
      "Free for teams up to 5 members, forever. Pro starts at $8/seat/month for unlimited members, advanced analytics, and priority support. Enterprise pricing is available for teams that need custom contracts, SSO, or SLAs.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Flux is SOC 2 Type II certified. Data is encrypted at rest and in transit. We support SSO, SAML, audit logs, and custom data residency for Enterprise customers. We never train AI models on your data.",
  },
  {
    question: "Does Flux work for non-engineering teams?",
    answer:
      "Absolutely. Product, design, and marketing teams use Flux just as much as engineering. The interface adapts to how your team works — not the other way around.",
  },
];

function FAQItem({ faq, isOpen, onToggle }: {
  faq: typeof faqs[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className="py-5 cursor-pointer"
      style={{ borderBottom: "1px solid var(--color-border)" }}
      onClick={onToggle}
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-medium text-white text-base">{faq.question}</h3>
        {/* Animated plus/minus icon */}
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold"
          style={{
            background: isOpen ? "var(--color-lime)" : "rgba(255,255,255,0.08)",
            color:      isOpen ? "#000" : "var(--color-muted)",
          }}
        >
          +
        </motion.div>
      </div>

      {/* AnimatePresence makes the exit animation work */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p className="pt-3 text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQs() {
  // Track which FAQ is currently open (null = none open)
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-28 px-6">
      <div className="container max-w-2xl mx-auto">
        <div className="flex justify-center mb-5">
          <Tag>FAQs</Tag>
        </div>
        <h2
          className="text-center font-bold mb-2"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#fff" }}
        >
          Questions? We&apos;ve got{" "}
          <span style={{ color: "var(--color-lime)" }}>answers.</span>
        </h2>
        <p className="text-center text-sm mb-12" style={{ color: "var(--color-muted)" }}>
          Still have questions? Email us at{" "}
          <a href="mailto:hello@flux.app" style={{ color: "var(--color-lime)" }}>
            hello@flux.app
          </a>
        </p>

        <div style={{ borderTop: "1px solid var(--color-border)" }}>
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.question}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
