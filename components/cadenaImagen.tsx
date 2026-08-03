import Image from "next/image";

const cadenaImagen = ({
  img,
  title,
  name,
  position,
  position1,
}: {
  img: string;
  title: string;
  name: string;
  position: string;
  position1: string;
}) => {
  return (
    <div className="flex items-center flex-col gap-6 mb-4">
      <div>
        <Image
          src={img}
          alt={position + position1}
          width={200}
          height={200}
          className="object-cover md:w-[150px] md:h-[150px] w-[100px] h-[100px]  "
        />
      </div>
      <div className="flex flex-col items-center gap-0">
        <p className="md:text-sm text-xs">{title}</p>
        <p className="font-bold md:text-sm text-xs">{name}</p>
        <p className="md:text-sm text-xs">{position}</p>
        <p className="md:text-sm text-xs">{position1}</p>
      </div>
    </div>
  );
};

export default cadenaImagen;
