import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const descrip = "Canal oficial de televisión las Fuerzas Armadas de Honduras.";
const title = "FFAA TV";
const url = "https://ffaatvhonduras.com/";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: {
    default: title,
    template: "%s | FFAA TV",
  },
  description: descrip,
  keywords: ["FFAA TV", "Televisión Honduras", "Noticias", "Canal"],
  openGraph: {
    title: title,
    description: descrip,
    images: ["/og-image.jpg"],
    url: url,
    locale: "es_HN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image", // Forces the large image layout instead of a tiny square
    title: title,
    description: descrip,
    site: url,
    creator: "@YourTwitterHandle",
    images: ["https://yourwebsite.com"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        {/* <div className="hidden md:block absolute inset-x-0 top-[80px] -z-10 h-auto ">
          <img src="/image/bg1.png" className=" " alt="background desktop" />
        </div> */}

        {/* Mobile background */}
        {/* <div className="block md:hidden absolute inset-x-0 top-[60px] md:top-[80px] -z-10">
          <img
            src="/image/bgmobile.png"
            className="w-full"
            alt="background mobile"
          />
        </div> */}
        {/* Mobile background */}
        <Navbar />
        {/* <main
          className="
          md:pt-30 
          pt-25  
          pt-[80px]"
        >
          {children}
        </main> */}

        {/* <main
          className="
            md:min-h-screen
            pt-25
            md:pt-30
           "
        >
          {children}
        </main> */}
        <main
          className="
            pt-25
            md:pt-30
            bg-[url('/image/bg2.png')]
            md:bg-[url('/image/bg1.png')]
            bg-[length:100%_auto]"
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
