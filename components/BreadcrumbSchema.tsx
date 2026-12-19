export default function BreadcrumbSchema({
  district,
  service,
  path,
}: {
  district: string;
  service: string;
  path?: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",

    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Ana Sayfa",
        item: "https://www.medisusaglik.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: district + " " + service,
        ...(path ? { item: "https://www.medisusaglik.com" + path } : {}),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
  );
}

