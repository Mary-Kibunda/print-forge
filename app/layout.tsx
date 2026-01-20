
import type { RootLayOutProps } from "./Types";
import { Albert_Sans, Montserrat_Alternates } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  display: "swap"
})

const montserratAlternates = Montserrat_Alternates({
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat-alternates"
})

export default function RootLayout({
  children,
}: RootLayOutProps) {
  return (
    <html lang="en">
      <body
        className={`${albertSans.className} ${montserratAlternates.variable}`}
      >
        {/* Navigation bar */}
        <nav className="z-50 sticky max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between w-full bg-white h-16">
          <div className="text-xl font-bold">
            {/* Desktop logo  */}
            <Image
              className="justify-start w-[200px] h-auto hidden md:block"
              src="/printforge.png"
              height={130}
              width={130}
              alt="Logo"
            />
            {/* Mobile logo */}
            <Image
              src="/Logo.png"
              alt="Printforge logo"
              height={50}
              width={50}
              className="justify-start w-[50px] h-auto block md:hidden "
            />
          </div>
          <div className="flex items-center space-x-2.5 flex-row gap-2.5 mt-3">
            
            <div className="text-gray-800 font-light  hover:text-gray-100 hover:bg-black rounded-2xl cursor-pointer px-6 py-3 ">
              <Link href="/">
                3D MODELS
              </Link>
            </div>

            <div className="text-gray-800 font-light hover:text-gray-100 hover:bg-black rounded-2xl cursor-pointer px-6 py-3">
              <Link href="/about">
                ABOUT
              </Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
