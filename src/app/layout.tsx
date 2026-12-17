import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import AgentWidget from "@/components/AgentWidget";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kaung Htet Zan Thar — Frontend Developer",
  description:
    "Frontend Developer based in Yangon, Myanmar. React, Next.js, TypeScript and Tailwind CSS. Core Insurance System and Customer Care Admin Panel at Innovix Solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${grotesk.variable} font-sans antialiased`}
      >
        {children}
        {/* Portfolio agent — mounted once here so it appears on every page */}
        <AgentWidget />
      </body>
    </html>
  );
}
