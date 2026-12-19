
import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import ContactBar from "@/components/ContactBar";
import Script from "next/script";

import OrganizationSchema from "@/components/OrganizationSchema";

import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.medisusaglik.com"),

  title: {
    default: "MEDİSU Evde Sağlık Hizmetleri | İstanbul",
    template: "%s | MEDİSU",
  },

  description:
    "MEDİSU Evde Sağlık Hizmetleri. İstanbul genelinde, özellikle Şişli, Beşiktaş, Kağıthane ve Beyoğlu bölgelerinde evde hemşirelik, kan alma, pansuman ve bakım hizmetleri.",

  applicationName: "MEDİSU",

  keywords: [
    "MEDİSU",
    "MEDISU",
    "MEDİSU Evde Sağlık Hizmetleri",
    "evde sağlık hizmeti",
    "İstanbul evde sağlık",
    "Şişli evde sağlık",
    "Beşiktaş evde sağlık",
    "Kağıthane evde sağlık",
    "Beyoğlu evde sağlık",
    "evde hemşire",
    "İstanbul evde hemşire",
    "evde serum",
    "evde kan alma",
    "evde pansuman",
    "evde enjeksiyon",
    "evde yara bakımı",
    "evde sonda değişimi",
    "evde yaşlı bakımı",
    "evde hasta bakımı",
  ],

  authors: [
    {
      name: "MEDİSU Evde Sağlık Hizmetleri",
      url: "https://www.medisusaglik.com/",
    },
  ],

  creator: "MEDİSU",
  publisher: "MEDİSU Evde Sağlık Hizmetleri",

  verification: {
    google: "eS9mLJpSNct92KHjaGmrfPBHLYyAOytkP43j2WbxhE",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: "MEDİSU Evde Sağlık Hizmetleri | İstanbul",
    description:
      "İstanbul genelinde evde sağlık, hemşirelik ve bakım hizmetleri.",
    siteName: "MEDİSU",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/images/hero.png",
        width: 1200,
        height: 630,
        alt: "MEDİSU Evde Sağlık Hizmetleri",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "MEDİSU Evde Sağlık Hizmetleri | İstanbul",
    description:
      "İstanbul genelinde evde sağlık, hemşirelik ve bakım hizmetleri.",
    images: ["/images/hero.png"],
  },

  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${poppins.variable} ${inter.variable}`}
    >
      <body className="bg-white text-slate-900 antialiased">

        <OrganizationSchema />

        {children}
        <ContactBar />

        {/* GOOGLE ANALYTICS */}
        <GoogleAnalytics gaId="G-9GEWR8787Q" />

        {/* MICROSOFT CLARITY */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){
                (c[a].q=c[a].q||[]).push(arguments)
              };
              t=l.createElement(r);
              t.async=1;
              t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];
              y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "xnbjauwpeg");
          `}
        </Script>

      </body>
    </html>
  );
}


