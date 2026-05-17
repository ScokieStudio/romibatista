import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Barbers } from "@/components/site/Barbers";
import { HoursPromo } from "@/components/site/HoursPromo";
import { Gallery } from "@/components/site/Gallery";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "SOMOS BARBER — Barbería en Avellaneda · Cortes & Barba" },
      {
        name: "description",
        content:
          "SOMOS BARBER es una barbería en Avellaneda, Buenos Aires. Cortes europeos, arreglo de barba y afeitado clásico. Reservá tu turno online y obtené 20% OFF.",
      },
      { property: "og:title", content: "SOMOS BARBER — Barbería en Avellaneda" },
      {
        property: "og:description",
        content: "Cortes europeos, arreglo de barba y afeitado clásico. Reservá online.",
      },
    ],
  }),
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Barbers />
      <HoursPromo />
      <Gallery />
      <Contact />
      <Footer />
      <WhatsAppFab />
    </main>
  );
}
