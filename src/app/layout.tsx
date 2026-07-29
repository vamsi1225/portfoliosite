import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import LegacyChrome from "./components/common/LegacyChrome";

export const metadata = {
  title: "Vamsi Morisetti",
  icons: {
    icon: [
      { url: "/ProfessionalHeadshot.ico", type: "image/x-icon" },
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <LegacyChrome>{children}</LegacyChrome>
        <Analytics />
      </body>
    </html>
  );
}
