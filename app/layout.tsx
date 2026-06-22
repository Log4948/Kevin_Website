import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next Level Gymnastics | Elite Mentorship Program",
  description:
    "A non-profit mentorship program connecting NCAA and elite gymnasts with the next generation of athletes. Professional, safe, and results-driven coaching.",
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Next Level Gymnastics | Elite Mentorship Program",
    description:
      "A non-profit mentorship program connecting NCAA and elite gymnasts with the next generation of athletes.",
    url: "https://nxtgymnastics.com",
    siteName: "Next Level Gymnastics",
    images: [
      {
        url: "https://images.unsplash.com/photo-1664304753462-834b4af2efa8?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Gymnast on rings",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Next Level Gymnastics | Elite Mentorship Program",
    description:
      "A non-profit mentorship program connecting NCAA and elite gymnasts with the next generation of athletes.",
    images: ["https://images.unsplash.com/photo-1664304753462-834b4af2efa8?auto=format&fit=crop&w=1200&q=80"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#0D1B2A]">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
