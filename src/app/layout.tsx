import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Allen Wellness Care | Spa & Wellness",
  description: "Discover the rituals, atmosphere and philosophy of Allen Wellness Care. A little room for yourself."
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
