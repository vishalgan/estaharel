import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Estaharel's Limited | Environmental & Engineering Solutions",
    template: "%s | Estaharel's Limited",
  },
  description:
    "Estaharel's Limited delivers waste management, construction engineering, and manpower services with efficiency, safety, and innovation across Nigeria.",
  keywords: [
    "waste management Nigeria",
    "environmental services",
    "construction engineering",
    "manpower supply Port Harcourt",
    "Estaharel",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
