import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Dog BARF Planner",
  description: "Personalized BARF-style meal plans for your dog.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-b from-white via-orange-50/30 to-amber-50/30 text-slate-900 min-h-screen antialiased">
        <Navigation />
        {children}
      </body>
    </html>
  );
}
