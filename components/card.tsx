import Image from "next/image";

const card = () => {
  return (
    <div className="flex flex-col  border shadow-2xl  rounded-2xl">
      <div>
        <Image
          src="/image/testimg.jpg"
          alt="Logo FFAA TV"
          width={700}
          height={700}
          className=" rounded-t-2xl object-cover md:w-full md:h-full w-full h-[100px]  "
        />
      </div>
      <div className="flex flex-col flex-1 gap-2 items-start justify-center pl-5 pr-5 pt-3 pb-3">
        <p className="text-lg ">Historia Militar</p>
        <div className="pl-3 pr-3 pt-1 pb-1 bg-red-500 rounded-lg text-white font-bold text-xs">
          <h1>Miercoles 1400 HRS</h1>
        </div>
        <p className="text-gray-400 text-sm text-justify">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere vel
          cum quidem earum dolorem.
        </p>
      </div>
    </div>
  );
};

export default card;
