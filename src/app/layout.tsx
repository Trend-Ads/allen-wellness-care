import type { Metadata } from "next";
import "./globals.css";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { ChatBotFloat } from "@/components/ChatBotFloat";

export const metadata: Metadata = {
  title: "Allen Wellness Care | Spa & Wellness",
  description: "Discover the rituals, atmosphere and philosophy of Allen Wellness Care. A little room for yourself.",
  verification: {
    google: "1egfmDgKSpQm2OI8CB6WzBjkVQHZQ4nV-neLWjtD8mE",
  },
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}<ChatBotFloat/><WhatsAppFloat/></body></html>;
}
