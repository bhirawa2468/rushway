import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { HeroSection } from "@/components/site/hero-section";
import { WorkSection } from "@/components/site/work-section";
import { StudioSection } from "@/components/site/studio-section";
import { ApproachSection } from "@/components/site/approach-section";
import { ExpertiseSection } from "@/components/site/expertise-section";
import { ConvictionsSection } from "@/components/site/convictions-section";
import { NotesSection } from "@/components/site/notes-section";
import { ContactSection } from "@/components/site/contact-section";
import { StarfieldCanvas } from "@/components/site/starfield-canvas";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-background">
      {/* Live cosmic backdrop: animated stars + comets + drifting nebulae */}
      <StarfieldCanvas />
      {/* All content sits above the canvas */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">
          <HeroSection />
          <WorkSection />
          <StudioSection />
          <ApproachSection />
          <ExpertiseSection />
          <ConvictionsSection />
          <NotesSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
