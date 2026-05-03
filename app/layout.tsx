import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Slack Notification Debt Analyzer – Find Your Team's Notification Overload",
  description: "Analyze your Slack workspace to identify channels and users causing notification fatigue. Get actionable insights to reduce noise and boost team productivity."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c64a08ff-02c4-4e2c-a60d-3862a4dd4bb4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
