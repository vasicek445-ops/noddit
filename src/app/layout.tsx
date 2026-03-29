import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Noddit — No edit. Just approve.",
  description:
    "AI-powered Reels production platform. Upload raw footage, AI proposes cuts and effects, you approve. No editing skills needed.",
  keywords: ["reels", "AI video editing", "instagram", "content creation", "video production"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-white">
        {children}
      </body>
    </html>
  );
}
