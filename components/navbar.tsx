"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import MenuSide from "@/components/menuside";
import { useState } from "react";

const navbar = () => {
  const pathname = usePathname();
  const links = [
    { href: "/nosotros", label: "NOSOTROS" },
    { href: "/programacion", label: "PROGRAMACIÓN" },
    { href: "/cableras", label: "CABLERAS" },
  ];
  const [menuOpen, setMenuopen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50  md:py-1.75 bg-[rgba(45,74,45,0.9)] backdrop-blur-[10px] border-b border-transparent transition-all duration-300">
      <div className="flex  items-center justify-between  px-5 md:px-30 max-w-full mx-auto ">
        {/* Logo */}

        <Link href="/" className="" onClick={() => setMenuopen(false)}>
          <div className="w-[170px] h-[70px] flex items-center justify-start  rounded-lg ">
            <Image
              src="/image/logoblanco.png"
              alt="Logo FFAA TV"
              width={170}
              height={80}
              className="object-contain md:w-[170px] md:h-[80px] w-[120px] h-[60px]"
            />
          </div>
        </Link>

        {/* Menu */}

        <ul className="hidden md:flex  items-center gap-8 list-none">
          {links.map((link) => {
            const isActive = pathname === link.href;

            return (
              <li key={link.href} className="relative">
                <Link href={link.href} className="relative pb-1 group">
                  <span className="font-semibold tracking-wider text-white/80 hover:text-white transition-colors ">
                    {link.label}
                  </span>

                  <span
                    className={`absolute left-0 -bottom-1 h-[2px] bg-[#C2B280] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0"
                    } group-hover:w-full`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile button */}

        <button
          className="md:hidden  flex flex-col gap-1.5 p-2 bg-transparent border-0"
          aria-label="Toggle menu"
          onClick={() => setMenuopen(!menuOpen)}
        >
          <span
            className={`w-6 h-[2px] bg-white transition-all duration-900 ease-in-out ${menuOpen ? "rotate-45 translate-y-1" : ""}`}
          ></span>

          {!menuOpen && (
            <span className="w-6 h-[2px] bg-white transition-all duration-900 ease-in-out"></span>
          )}

          <span
            className={`w-6 h-[2px] bg-white transition-all duration-900 ease-in-out ${menuOpen ? "-rotate-45 -translate-y-1" : ""}`}
          ></span>
        </button>
      </div>

      <MenuSide menuOpen={menuOpen} setMenuopen={setMenuopen} />
    </nav>
  );
};

export default navbar;
