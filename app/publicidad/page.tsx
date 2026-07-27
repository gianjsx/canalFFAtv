import Image from "next/image";
import { MailIcon, PhoneIcon } from "lucide-react";

const Page = () => {
  return (
    <div className="flex gap-4 flex-col max-w-4xl mx-auto md:min-h-180 mb-10 ">
      <div className="flex flex-col items-center justify-center">
        {/* <Image
          src="/image/logoNegro.png"
          alt="Logo FFAA TV"
          width={700}
          height={700}
          className="object-cover md:w-100 md:h-100 w-50 h-50  "
        /> */}
      </div>
      <div className="flex flex-col   gap-10 items-center justify-center">
        <div className="w-sm md:w-lg">
          <p className="font-semibold text-justify text-sm md:text-lg">
            Si estás interesado en oportunidades de pauta publicitaria o
            solicitudes de colaboración, contacta a nuestro equipo.
          </p>
        </div>
        <div className="flex justify-around bg-[#C2B280] rounded-lg w-sm px-4 py-2 text-black font-bold">
          <MailIcon />
          <p>ffaatv@ffaatv.com</p>
        </div>
        <div className="flex justify-around bg-[#C2B280] rounded-lg w-sm px-4 py-2 text-black font-bold">
          <PhoneIcon fill="#000000" />
          <p>+504 8976-9833</p>
        </div>
        <div className="flex p-5 w-sm flex-col gap-5 bg-[#C2B280] rounded-lg">
          <div className="flex flex-col gap-2">
            <label className="text-white" htmlFor="name">
              Nombre:
            </label>
            <input
              className="border bg-white rounded-lg px-4 py-1"
              type="text"
              id="name"
              placeholder="Tu nombre"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-white" htmlFor="email">
              Correo electrónico:
            </label>
            <input
              className="border bg-white rounded-lg px-4 py-1"
              type="email"
              id="email"
              placeholder="Tu correo electrónico"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-white" htmlFor="message">
              Mensaje:
            </label>
            <textarea
              className="border bg-white rounded-lg px-4 py-1"
              id="message"
              placeholder="Tu mensaje"
            ></textarea>
          </div>
          <button
            type="submit"
            className="bg-[#2F3E1F] cursor-pointer text-white py-2 px-4 rounded-lg"
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
};

export default Page;
