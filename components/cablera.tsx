import Image from "next/image";
import Nosotrostitle from "@/components/nosotrosTitle";

const cablera = ({ name, img }: { name: string; img: string }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-0">
      {/* <Nosotrostitle text={name} /> */}
      <Image
        src={img}
        alt={name}
        width={200}
        height={200}
        className="object-cover rounded-2xl md:w-30 md:h-30 w-23 h-23  "
      />
      {/* <h2 className="text-xl font-bold text-black">{num}</h2> */}
    </div>
  );
};

export default cablera;
