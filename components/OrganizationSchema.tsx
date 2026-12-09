
export default function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.medisusaglik.com/#organization",

    name: "MEDİSU Evde Sağlık Hizmetleri",

    alternateName: [
      "MEDİSU",
      "MEDISU",
    ],

    url: "https://www.medisusaglik.com/",

    logo: {
      "@type": "ImageObject",
      url: "https://www.medisusaglik.com/logo.png",
    },

    image: "https://www.medisusaglik.com/images/hero.png",

    telephone: "+905428939646",

    email: "medisu.saglikhizmetleri@gmail.com",

    description:
      "MEDİSU Evde Sağlık Hizmetleri. İstanbul genelinde evde sağlık, hemşirelik ve bakım hizmetleri.",

    areaServed: {
      "@type": "City",
      name: "İstanbul",
      containedInPlace: {
        "@type": "Country",
        name: "Türkiye",
      },
    },

    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+905428939646",
      contactType: "customer service",
      areaServed: "TR",
      availableLanguage: ["tr"],
    },
  };

  return (
    <script
      id="medisu-organization-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}


