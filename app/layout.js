import { Cinzel, Inter } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "SHIVSHANKAR Properties | Ultra-Luxury Real Estate Maharashtra & Gujarat",
  description: "Curated portfolio of ultra-luxury bungalows, penthouses, premium villas, and high-end apartments in Maharashtra & Gujarat. Private listings above ₹3 Crore for HNIs, NRIs, and institutional investors.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${inter.variable}`}>
      <body style={{ margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  );
}
