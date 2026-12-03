import { Great_Vibes, Kaushan_Script, Lora, Playfair_Display } from "next/font/google";
import "./globals.css";
import { wedding } from "../data/weddingData";

const names = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-names", display: "swap" });
const script = Kaushan_Script({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });
const body = Lora({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-body", display: "swap" });
const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display", display: "swap" });

const title = `${wedding.groom.name} & ${wedding.bride.name} — Wedding Invitation`;

export const metadata = {
  title,
  description: `You are warmly invited to the wedding of ${wedding.groom.name} & ${wedding.bride.name}.`,
  openGraph: {
    title,
    description: "Tap to open your invitation.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#9d92aa",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${names.variable} ${script.variable} ${body.variable} ${display.variable}`}>
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
