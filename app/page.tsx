import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ReviewStrip from "@/components/ReviewStrip";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import ColourPhilosophy from "@/components/ColourPhilosophy";
import FAQ from "@/components/FAQ";
import ServiceArea from "@/components/ServiceArea";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Dave's Painters",
  description:
    "Professional painting contractor serving the Niagara Region since 2019. Interior and exterior painting, accent walls, trim, ceiling, and commercial.",
  url: "https://daves-painters.vercel.app",
  telephone: "+12896969479",
  address: {
    "@type": "PostalAddress",
    streetAddress: "27 King St",
    addressLocality: "Thorold",
    addressRegion: "ON",
    postalCode: "L2V 3T6",
    addressCountry: "CA",
  },
  openingHours: ["Mo-Fr 09:00-17:00", "Sa 09:00-17:00"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.7",
    reviewCount: "49",
    bestRating: "5",
  },
  areaServed: ["Thorold", "St. Catharines", "Niagara Region"],
  sameAs: ["https://www.facebook.com/davespainters/"],
  founder: {
    "@type": "Person",
    name: "Dave",
  },
  foundingDate: "2019",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main-content">
        <Hero />
        <ReviewStrip />
        <Services />
        <Process />
        <Testimonials />
        <ColourPhilosophy />
        <FAQ />
        <ServiceArea />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
