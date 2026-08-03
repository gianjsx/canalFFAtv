import Image from "next/image";

const card = ({
  titulo,
  horario,
  descripcion,
  descripcion2,
  img,
}: {
  titulo: string;
  horario: string;
  descripcion: string;
  descripcion2: string;
  img: string;
}) => {
  return (
    <div className="w-[70%] shrink-0 snap-center rounded-t-2xl border border-gray-200 shadow-sm md:w-full">
      <div className="relative w-full h-[200px]">
        <Image
          loading="lazy"
          src={img}
          alt={titulo}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="rounded-t-2xl object-cover"
        />
      </div>
      <div className="flex flex-col flex-1 gap-2 items-start justify-center pl-5 pr-5 pt-3 pb-3">
        <p className="text-lg ">{titulo}</p>
        <div className="pl-3 pr-3 pt-1 pb-1 bg-[#c2b280] rounded-lg  font-semibold text-xs">
          <h1>{horario}</h1>
        </div>
        <p className="text-gray-600 text-sm text-justify">{descripcion}</p>
        <p className="text-gray-600 text-sm text-justify">{descripcion2}</p>
      </div>
    </div>
  );
};

export default card;
