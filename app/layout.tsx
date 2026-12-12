import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import { StartAtTop } from "@/components/StartAtTop";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ProMotion — Six specialist video teams, one production partner",
  description:
    "ProMotion is a creative production studio: 3D, SaaS motion graphics, editing, podcasts, UGC, and on-site videography — each handled by a dedicated specialist team.",
};

// Explicit viewport: device-width + initial-scale 1, and NO maximum-scale /
// user-scalable lock, so pinch-zoom and browser zoom keep working everywhere.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <StartAtTop />
        {children}
      </body>
    </html>
  );
}
