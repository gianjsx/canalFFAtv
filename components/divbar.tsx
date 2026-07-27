import Image from "next/image";

const divbar = () => {
  return (
    <div className="w-full ">
      <Image
        src="/image/bardiv.png"
        alt="Equipo FFAA TV"
        width={100}
        height={700}
        className="w-full h-1"
      />
    </div>
  );
};

export default divbar;
