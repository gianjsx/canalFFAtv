import Cablera from "@/components/cablera";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cableras",

  description: "",
};

const page = () => {
  const cableras = [
    {
      name: "CABLE COLOR",
      img: "/image/CABLECOLOR.jpg",
    },
    {
      name: "TIGO",
      img: "/image/TIGO.jpg",
    },
    {
      name: "CLARO",
      img: "/image/CLARO.png",
    },
  ];
  return (
    <div className="flex gap-7 flex-col max-w-4xl mx-auto md:min-h-180 min-h-auto mb-10">
      <div className="flex items-start justify-center">
        <h1 className="text-lg md:text-4xl font-bold  text-black">
          Cableras de Honduras
        </h1>
      </div>
      <div className="flex flex-col items-center justify-between gap-7 md:flex-row">
        {cableras.map((cablera, index) => (
          <Cablera key={index} name={cablera.name} img={cablera.img} />
        ))}
      </div>
      <div className="pt-6 pl-4">
        <p className="text-justify text-sm md:text-xl font-semibold text-black">
          Sintonízanos en Canal 71.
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
