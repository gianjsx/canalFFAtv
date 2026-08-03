import VideoPlayer from "@/components/videoplayer";
import Image from "next/image";

const schema = {
  "@context": "https://schema.org",

  "@type": "TelevisionChannel",

  name: "FFAA TV HN",

  alternateName: "Fuerzas Armadas TV",

  url: "https://www.ffaatvhonduras.com",

  logo: "https://ffaa.tv/logo.png",

  slogan: "Al Servicio del Pueblo!",

  foundingDate: "2015",

  email: "ffaatv.honduras@gmail.com",

  description:
    "Canal oficial de televisión de las Fuerzas Armadas de Honduras.",

  inLanguage: "es",

  areaServed: "HN",

  sameAs: [
    "https://www.x.com/ffaatvhonduras",
    "https://www.facebook.com/profile.php?id=61573680817302",
    "https://www.instagram.com/ffaatvhonduras",
    "https://www.tiktok.com/@ffaatvhonduras",
    "https://www.youtube.com/@ffaatvhonduras",
  ],
};

const page = () => {
  return (
    <div className="flex gap-4 flex-col  max-w-4xl  mx-auto md:min-h-180  md:mb-5">
      <div className="flex-shrink-0 md:pl-0 pl-2">
        <Image
          src="/image/btnlive.png"
          alt="FFAA TV Live"
          width={90}
          height={120}
          className="w-22.5 h-auto md:w-30 md:h-auto"
        />
      </div>
      <div className="md:h-[500]  md:w-full flex items-center justify-center">
        <VideoPlayer />
      </div>
      <div className="flex-shrink-0 flex items-center justify-center mb-3">
        <Image
          src="/image/bannerffaa2.jpg"
          alt="FFAA TV Al Servicio del Pueblo"
          width={350}
          height={80}
          className="w-62.5 h-auto md:w-87.5 md:h-87.5"
        />
      </div>
    </div>
  );
};

export default page;
