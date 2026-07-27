import Image from "next/image";
import Nosotrostitle from "@/components/nosotrosTitle";
import Cablera from "@/components/cablera";

const page = () => {
  const cableras = [
    {
      name: "TIGO",
      img: "/image/TIGO.jpg",
      num: "Canal 71",
    },
    {
      name: "CLARO",
      img: "/image/CLARO.png",
      num: "Canal 71",
    },
    {
      name: "CABLE COLOR",
      img: "/image/CABLECOLOR.jpg",
      num: "Canal 71",
    },
  ];
  return (
    <div className="flex gap-7 flex-col max-w-4xl mx-auto md:min-h-180 min-h-auto mb-10 ">
      <div className="flex flex-col items-center justify-center">
        {/* <Image
          src="/image/logoNegro.png"
          alt="Logo FFAA TV"
          width={700}
          height={700}
          className="object-cover md:w-80 md:h-80 w-50 h-50  "
        /> */}
      </div>
      <div className="flex items-center justify-center">
        <h1 className="text-lg md:text-4xl font-bold  text-black">
          Cableras de Honduras
        </h1>
      </div>
      <hr />
      <div className="flex flex-col items-center justify-between gap-7 md:flex-row">
        {cableras.map((cablera, index) => (
          <Cablera
            key={index}
            name={cablera.name}
            img={cablera.img}
            num={cablera.num}
          />
        ))}
      </div>
      <div className="pt-6">
        <p className="text-justify text-sm md:text-xl text-black">
          Sintoniza FFAA TV en el Canal 71.
        </p>
        <br />
        <p className="text-justify text-sm md:text-xl text-black">
          Solicita el canal de FFAA TV en tu sistema de cable.
        </p>
      </div>
    </div>
  );
};

export default page;
