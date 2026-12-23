
import type { Metadata } from "next";
import ScrollProgress from "@/components/ScrollProgress";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Districts from "@/components/Districts";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import FloatingWhatsapp from "@/components/FloatingWhatsapp";

export const metadata: Metadata = {
  title: {
    absolute: "MEDİSU Evde Sağlık Hizmetleri | İstanbul",
  },
  description:
    "MEDİSU Evde Sağlık Hizmetleri. İstanbul genelinde, özellikle Şişli, Beşiktaş, Kağıthane ve Beyoğlu bölgelerinde evde sağlık, hemşirelik ve bakım hizmetleri.",
  alternates: {
    canonical: "https://www.medisusaglik.com/",
  },
  openGraph: {
    title: "MEDİSU Evde Sağlık Hizmetleri | İstanbul",
    description:
      "İstanbul genelinde evde sağlık, hemşirelik ve bakım hizmetleri.",
    url: "https://www.medisusaglik.com/",
    siteName: "MEDİSU",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "https://www.medisusaglik.com/images/hero.png",
        alt: "MEDİSU Evde Sağlık Hizmetleri",
      },
    ],
  },
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.medisusaglik.com/#website",
  name: "MEDİSU",
  alternateName: [
    "MEDİSU Evde Sağlık Hizmetleri",
    "MEDISU",
  ],
  url: "https://www.medisusaglik.com/",
  inLanguage: "tr-TR",
  publisher: {
    "@id": "https://www.medisusaglik.com/#organization",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(website),
        }}
      />

      <ScrollProgress />

      <Header />

      <main className="overflow-hidden bg-white">
        <Hero />
        <Stats />
        <Services />
        <HowItWorks />
        <Gallery />
        <About />
        <Testimonials />
        <Districts />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
      <FloatingWhatsapp />
    </>
  );
}

