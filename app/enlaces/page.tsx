import Image from "next/image";
import Link from "next/link";
import Enlaces from "@/components/enlaces";

const enlaces = () => {
  const links = [
    {
      name: "Secretaría de Defensa",
      link: "https://sedena.gob.hn",
      img: "/image/sedena1.jpg",
    },
    {
      name: "Fuerzas Armadas de Honduras",
      link: "https://www.ffaa.mil.hn",
      img: "/image/ffaa11.jpg",
    },
    {
      name: "Hospital Militar",
      link: "https://hospitalmilitar.hn",
      img: "/image/hm1.jpg",
    },
    {
      name: "IPM",
      link: "https://grupoipm.hn",
      img: "/image/ipm1.jpg",
    },
  ];
  return (
    <div className="flex gap-4 flex-col max-w-4xl mx-auto md:min-h-180  mb-10 items-center ">
      <div className="flex flex-col items-center justify-center">
        {/* <Image
          src="/image/logoNegro.png"
          alt="Logo FFAA TV"
          width={700}
          height={700}
          className="object-cover md:w-100 md:h-100 w-50 h-50  "
        /> */}
      </div>
      {/* <div className="flex flex-col gap-4"> */}
      <div className="flex flex-col  md:w-lg w-full justify-center  items-center gap-7">
        {links.map((item, index) => (
          <Enlaces
            key={index}
            name={item.name}
            link={item.link}
            img={item.img}
          />
        ))}
      </div>
      {/* </div> */}
    </div>
  );
};

export default enlaces;
