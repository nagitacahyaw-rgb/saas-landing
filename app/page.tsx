// This is the main page — a SERVER COMPONENT.
// It imports all section components and assembles the landing page.
// Most sections are CLIENT COMPONENTS (they use framer-motion),
// which is fine — Next.js allows Client Components inside Server Components.

import Hero         from "@/sections/Hero";
import LogoTicker   from "@/sections/LogoTicker";
import Introduction from "@/sections/Introduction";
import Features     from "@/sections/Features";
import Integrations from "@/sections/Integrations";
import FAQs         from "@/sections/FAQs";
import CallToAction from "@/sections/CallToAction";

export default function Page() {
  return (
    <>
      <Hero />
      <LogoTicker />
      <Introduction />
      <Features />
      <Integrations />
      <FAQs />
      <CallToAction />

      <footer
        className="text-center py-8 text-sm"
        style={{ borderTop: "1px solid var(--color-border)", color: "var(--color-muted)" }}
      >
        © {new Date().getFullYear()} Flux, Inc. · Built with Next.js + Framer Motion
      </footer>
    </>
  );
}
