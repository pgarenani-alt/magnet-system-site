import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  // ─── Edit these to rebrand ───────────────────────────────────
  title: "Magnet | AI DeFi Trading Agent",
  description: "Type your DeFi intent. Magnet does the rest.",
  // ─────────────────────────────────────────────────────────────
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-surface-0 text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
