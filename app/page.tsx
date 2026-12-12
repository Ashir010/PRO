import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ServiceCards } from "@/components/services/ServiceCards";
import { StackedServices } from "@/components/StackedServices";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/Footer";
import { ServiceExpandProvider } from "@/components/services/ServiceExpand";
import { GlowBackground } from "@/components/media/GlowBackground";
import { StackAnchors } from "@/components/stack/StackAnchors";

export default function Home() {
  return (
    <ServiceExpandProvider>
      <GlowBackground />
      <Header />
      <StackAnchors />
      <main className="flex-1">
        <Hero />
        <ServiceCards />
        <StackedServices />
        <Contact />
      </main>
      <Footer />
    </ServiceExpandProvider>
  );
}
