import Image from "next/image";
import Link from "next/link";

const footer = () => {
  const socialLinks = [
    {
      name: "X",
      href: "https://www.x.com/ffaatvhonduras",
      icon: "/image/X.png",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61573680817302",
      icon: "/image/FACEBOOK.png",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/ffaatvhonduras",
      icon: "/image/INSTAGRAM.png",
    },
    {
      name: "TikTok",
      href: "https://www.tiktok.com/@ffaatvhonduras",
      icon: "/image/TIKTOK.png",
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@ffaatvhonduras",
      icon: "/image/YOUTUBE.png",
    },
  ];
  return (
    <footer className="bg-[#2d4a2d] text-white px-8 py-10 w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-20 max-w-7xl mx-auto px-4 md:px-20">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest mb-5">
            Contáctanos
          </h3>
          <p className="text-sm font-semibold mb-0.5">Dirección:</p>
          <p className="text-sm text-white/75 mb-4 leading-relaxed">
            Col. Predios del Recreo, contiguo a ECAMAN. Tegucigalpa, Honduras
          </p>
          <p className="text-sm font-semibold mb-0.5">Teléfono:</p>
          <p className="text-sm text-white/75 mb-4">(+504) 3366-7373</p>
          <p className="text-sm font-semibold mb-0.5">Correo:</p>
          <p className="text-sm text-white/75">ffaatv.honduras@gmail.com</p>
        </div>

        <div className="flex flex-col ">
          {/* <h3 className="text-sm font-bold uppercase tracking-widest mb-5">
            Interactúa
          </h3> */}
          <Link
            href="/publicidad"
            className="block text-sm text-white/75 hover:text-white mb-2"
          >
            Publicidad
          </Link>
          <Link
            href="/enlaces"
            className="block text-sm text-white/75 hover:text-white mb-2"
          >
            Enlaces
          </Link>
          <p className="text-sm font-semibold mt-5 mb-2">Redes Sociales</p>
          <div className="flex gap-4">
            {socialLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                aria-label={link.name}
                className="hover:opacity-75 transition-opacity"
                target="_blank"
              >
                <Image src={link.icon} alt={link.name} width={35} height={35} />
              </Link>
            ))}
          </div>

          {/* <Link href="#" aria-label="Facebook">
              <Image
                src="/image/FACEBOOK.png"
                alt="Facebook"
                width={30}
                height={30}
              />
            </Link>
            <Link href="#" aria-label="Instagram">
              <Image
                src="/image/INSTAGRAM.png"
                alt="Instagram"
                width={30}
                height={30}
              />
            </Link>
            <Link href="#" aria-label="TikTok">
              <Image
                src="/image/TIKTOK.png"
                alt="TikTok"
                width={30}
                height={30}
              />
            </Link>
            <Link href="#" aria-label="YouTube">
              <Image
                src="/image/YOUTUBE.png"
                alt="YouTube"
                width={30}
                height={30}
              />
            </Link>
            <Link href="#" aria-label="Twitter">
              <Image src="/image/X.png" alt="Twitter" width={30} height={30} />
            </Link> */}
        </div>

        <div className="  flex items-center justify-center">
          <Image
            src="/image/logofooter.png"
            alt="Logo"
            width={200}
            height={100}
            className="md:w-[200px] md:h-[100px] w-[150px] h-[75px]"
          />
        </div>
      </div>
    </footer>
  );
};

export default footer;
