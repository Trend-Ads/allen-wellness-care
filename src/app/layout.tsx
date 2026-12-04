import type { Metadata } from "next";
import { origin } from "@/data/site";
import Script from "next/script";
import "./globals.css";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { ChatBotFloat } from "@/components/ChatBotFloat";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: "Allen Wellness Care | Spa & Wellness",
  description: "Discover the rituals, atmosphere and philosophy of Allen Wellness Care. A little room for yourself.",
  verification: {
    google: "1egfmDgKSpQm2OI8CB6WzBjkVQHZQ4nV-neLWjtD8mE",
  },
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return (
    <html lang="en">
      <body id="site-top">
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TB4LD5WH"
          strategy="afterInteractive"
        />
        <Script id="gtm-datalayer" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        {children}
        <ChatBotFloat/>
        <WhatsAppFloat/>
      </body>
    </html>
  );
}
