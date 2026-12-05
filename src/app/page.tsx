import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import Showcase3D from "@/components/Showcase3D";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { BUSINESS } from "@/components/data";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: BUSINESS.name,
  description: BUSINESS.category,
  telephone: "+989306654829",
  address: { "@type": "PostalAddress", addressCountry: "IR", addressLocality: "تهران", streetAddress: "محله جی، بلوار استاد معین، خیابان صاحب‌الزمان" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], opens: "10:00", closes: "19:00" }],
  sameAs: [BUSINESS.instagramHref, BUSINESS.baladUrl],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Showcase3D />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
