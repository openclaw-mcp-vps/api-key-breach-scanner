import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Key Breach Scanner — Scan GitHub/GitLab for Leaked API Keys",
  description: "Continuously monitors public repositories for your organization's API keys. Get instant alerts when keys are exposed before attackers exploit them."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f2d93f7e-6359-46b7-9766-b1fd2902c8e4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
