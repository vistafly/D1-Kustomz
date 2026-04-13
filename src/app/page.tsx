import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import About from "@/components/About";
import CTA from "@/components/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid
        variant="compact"
        heading="What We Do"
        eyebrow="Services"
        lead="Paint, body, fabrication, and mechanical — everything under one roof, all done in-house by people who actually care how it turns out."
      />
      <About />
      <CTA />
    </>
  );
}
