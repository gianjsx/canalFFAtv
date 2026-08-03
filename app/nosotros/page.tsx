import Image from "next/image";
import NosotrosTitle from "@/components/nosotrosTitle";
import NosotrosDescrp from "@/components/nosotrosDescrp";
import CadenaImagen from "@/components/cadenaImagen";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nosotros",

  description: "",
};

const page = () => {
  const cadenaDeMando = [
    {
      img: "/image/presi.jpg",
      title: "",
      name: "Nasry Juan Asfura Zablah",
      position: "Presidente Constitucional de la República y ",
      position1: "Comandante General de las Fuerzas Armadas de Honduras",
    },
    {
      img: "/image/defensa.jpg",
      title: "",
      name: "Enrique Rodríguez Burchard",
      position: "Secretario de Estado",
      position1: "Despacho de Defensa Nacional",
    },
    {
      img: "/image/jemc.jpg",
      title: "General de División",
      name: "Héctor Benjamín Valerio Ardón",
      position: "Jefe del Estado Mayor Conjunto",
      position1: "",
    },
    {
      img: "/image/director.jpeg",
      title: "Coronel de Artillería",
      name: "Rigoberto Mejía Oliva",
      position: "Director de Telecomunicaciones",
      position1: "",
    },
  ];

  const textos = [
    {
      text1: "MISIÓN",
      text2:
        "Informar, educar y servir a Honduras como el canal oficial de las Fuerzas Armadas, generando contenidos de valor que fortalezcan la comunicación institucional, la identidad nacional y el vínculo con la ciudadanía.",
    },
    {
      text1: "VISIÓN",
      text2:
        "Ser referente de la televisión pública en Honduras, con una programación variada que informe y entretenga, destacándose por su credibilidad, cercanía y aporte al desarrollo del país.",
    },
    {
      text1: "VALORES",
      text2: "Compromiso | Credibilidad | Servicio",
    },
  ];
  return (
    <div className="flex gap-4 flex-col max-w-4xl mx-auto md:min-h-180 ">
      <div className="  flex items-center justify-center">
        <Image
          src="/image/logodir.png"
          alt="Direccion Telecomunicaciones"
          width={500}
          height={500}
          className="object-cover md:w-125 md:h-125 w-75 h-75"
        />
      </div>
      <div className="flex flex-col gap-6 px-5 pb-6">
        <NosotrosDescrp
          text="La Dirección de Telecomunicaciones del Estado Mayor Conjunto es una dependencia de las
Fuerzas Armadas de Honduras, encargada de gestionar el canal de televisión de la
institución militar."
        />
        <div className="flex items-center justify-center md:mt-15 mt-10">
          <Image
            src="/image/logoNegro.png"
            alt="Canal FFAA TV"
            width={700}
            height={700}
            className="object-cover md:w-[350px] md:h-[350px] w-[220px] h-[220px]  "
          ></Image>
        </div>
        <div className="mb-5">
          <NosotrosDescrp
            text="FFAA TV inició operaciones el 26 de noviembre de 2015, consolidándose
          como el canal oficial de las Fuerzas Armadas de Honduras, orientado a
          brindar una programación informativa, educativa y cultural “Al
          Servicio del Pueblo”."
          />
        </div>
      </div>
      <div className="relative w-full h-3">
        <Image
          src="/image/bardiv.png"
          alt="Barra de División"
          fill
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-6 px-5 pb-6">
        {textos.map((item, index) => (
          <div key={index} className="mt-5">
            <NosotrosTitle text={item.text1} />
            <NosotrosDescrp text={item.text2} />
          </div>
        ))}
      </div>
      <div className="relative w-full h-3">
        <Image
          src="/image/bardiv.png"
          alt="Barra de División"
          fill
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-10 px-5 pb-10">
        <div className="flex items-center mt-5 justify-center">
          <h1 className="md:text-3xl text-2xl font-bold">CADENA DE MANDO</h1>
        </div>
        {cadenaDeMando.map((item, index) => (
          <div key={index}>
            <CadenaImagen
              img={item.img}
              title={item.title}
              name={item.name}
              position={item.position}
              position1={item.position1}
            />
            {index < cadenaDeMando.length - 1 && <hr />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default page;
