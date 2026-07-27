"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuside = ({
  menuOpen,
  setMenuopen,
}: {
  menuOpen: boolean;
  setMenuopen: (open: boolean) => void;
}) => {
  const pathname = usePathname();
  const links = [
    { href: "/nosotros", label: "NOSOTROS" },
    { href: "/programacion", label: "PROGRAMACIÓN" },
    { href: "/cableras", label: "CABLERAS" },
  ];
  return (
    <div
      className={`fixed top-[70px] min-h-screen  bottom-0 w-full bg-[rgba(47,62,31,0.9)] backdrop-blur-[10px] border-r border-transparent transform transition-transform duration-900 ease-in-out ${menuOpen ? "translate-x-0" : "translate-x-full"} z-50 `}
    >
      <div className=" h-full w-full flex flex-col  p-20 ">
        <ul className=" md:flex flex flex-col items-center gap-20 list-none">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  className="relative pb-1 group"
                  onClick={() => setMenuopen(false)}
                >
                  <span className="font-semibold tracking-wider text-white/80 hover:text-white transition-colors">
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
      </div>
    </div>
  );
};
//
export default menuside;
