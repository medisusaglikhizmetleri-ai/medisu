import type { MetadataRoute } from "next";
import { districtSlugs, serviceSlugs } from "@/lib/istanbul";

const allServices = [
  ...serviceSlugs,

  // YENİ ANA HİZMET SAYFALARI
  "enjeksiyon",
  "sonda-degisimi",
  "yara-bakimi",
  "idrar-tahlili",

  // DİĞER HİZMETLER
  "glutatyon-tedavisi",
  "pascorbin-tedavisi",
  "todavit-multivitamin",
  "nad-plus-tedavisi",
  "mounjaro-tedavisi",

  // TAD 600 SAYFASI GERÇEKTEN VARSA BUNU DA EKLE
  "tad-600",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.medisusaglik.com";

  const pages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];

  // Ana hizmet detay sayfaları
  allServices.forEach((service) => {
    pages.push({
      url: `${baseUrl}/hizmetler/${service}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    });
  });

  // İstanbul ilçe + hizmet sayfaları
  districtSlugs.forEach((district) => {
    serviceSlugs.forEach((service) => {
      pages.push({
        url: `${baseUrl}/istanbul/${district}/${service}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    });
  });

  return pages;
}

