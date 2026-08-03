import Link from "next/link";
import { ArrowBigLeft } from "lucide-react";

const page = () => {
  return (
    <div className="md:w-full w-xs  mx-auto min-h-150 flex items-center gap-8 flex-col">
      <span className="text-2xl font-semibold text-justify">
        ¡Gracias por contactarnos!
      </span>
      <span className="text-justify text-xl">
        Hemos recibido tu mensaje. Nuestro equipo lo revisará y te responderá lo
        antes posible.
      </span>
      <Link href={"/"}>
        <div className="flex items-center text-xl shadow-2xl mt-4 font-semibold bg-[#C2B280] px-4 py-1 rounded-2xl">
          <ArrowBigLeft />
          Volver al inicio
        </div>
      </Link>
    </div>
  );
};

export default page;
