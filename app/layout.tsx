import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WP SecurePatch – Automated WordPress Security Updates",
  description: "Monitor WordPress sites for vulnerabilities and apply security patches automatically. Built for web agencies managing multiple client sites."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="947d5299-49f0-4680-9b04-a46286eb70af"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
