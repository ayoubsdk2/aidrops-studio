import { Navbar } from "@/components/studio/navbar";
import { Hero } from "@/components/studio/hero";
import { VideoVault } from "@/components/studio/video-vault";
import { Workflow } from "@/components/studio/workflow";
import { Packages } from "@/components/studio/packages";
import { ContactSection } from "@/components/studio/contact-section";
import { Footer } from "@/components/studio/footer";

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[200] rounded-lg bg-primary px-5 py-3 text-black focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <VideoVault />
        <Workflow />
        <Packages />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
