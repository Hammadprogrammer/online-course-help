import type { Metadata } from "next";
import Script from "next/script";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/share-component/navbar/navbar";
import Footer from "@/share-component/footer/footer";
import ScrollReveal from "@/share-component/scroll_reveal/scroll_reveal";
import WhatsAppButton, { CONTACT_PHONE } from "@/share-component/whatsapp_button/whatsapp_button";
import { services, subjects } from "@/container/pages/pages_data";

const GTM_ID = "GTM-TC6ZLFD9";
const navServices = services.map((c) => ({ name: c.navName, url: `/${c.slug}/` }));
const navSubjects = subjects.map((s) => ({ name: s.navName, url: `/${s.slug}/` }));

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Online Course Helper",
  alternateName: "Online Course Helper",
  url: "https://www.onlinecoursehelper.com/",
  logo: "https://www.onlinecoursehelper.com/logo-mark.svg",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: CONTACT_PHONE,
    contactType: "customer service",
    areaServed: "US",
    availableLanguage: "en",
  },
  sameAs: [
    "https://www.facebook.com/onlinecoursehelper",
    "https://www.instagram.com/onlinecoursehelper/",
  ],
};

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.onlinecoursehelper.com'),
  title: "Online Course Helper",
  description: "Get expert assistance for your online courses, classes, and exams with Online Course Helper.",
  icons: {
    icon: "/logo-mark.svg",
    shortcut: "/logo-mark.svg",
    apple: "/logo-mark.svg",
  },
  // Client ka Google Search Console verification code
  verification: {
    google: "kZ8Lgj4nAz9cd6bgoxMELlYxMOAT8lyl6lXjvqVQdvY",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body
        className={`${poppins.variable} antialiased`}
      >
        <Navbar services={navServices} subjects={navSubjects} />
        {children}
        <Footer />
        <ScrollReveal />
        <WhatsAppButton />
        <Script
          id="gtm-src"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
      </body>
    </html>
  );
}