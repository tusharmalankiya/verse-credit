import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import LenisInit from "../components/LenisInit";
import Header from "../components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import HashScroller from "@/components/HashScroller";
import TextAnimations from "@/components/TextAnimations";


const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ['400', '500', '600', '700', '800']
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ['400', '500', '600', '700', '800']
});

const appURL = new URL(process.env.NEXT_PUBLIC_APP_URL);

export const metadata = {
  metadataBase: appURL,
  title: "VÉRSE | Shopping Privileges",
  description: "A premium credit card that brings you exclusive discounts, priority checkout and exceptional shopping experiences at selected partner stores.",
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.png"
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body>
        <LenisInit/>
        <HashScroller />
        <TextAnimations />
        <Header />
        {children}
        <Footer />
        </body>
    </html>
  );
}
