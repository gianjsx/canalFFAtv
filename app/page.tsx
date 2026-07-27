import VideoPlayer from "@/components/videoplayer";
import Image from "next/image";

const page = () => {
  return (
    <div className="flex gap-4 flex-col  max-w-4xl  mx-auto md:min-h-180  md:mb-5">
      <div className="flex-shrink-0  ">
        <Image
          src="/image/btnlive.png"
          alt="Description"
          width={120}
          height={120}
          className="w-[90px] h-auto md:w-[120px] "
        />
      </div>
      <div className=" bg-black md:h-[500] h-[243] nd:w-full flex items-center justify-center">
        <VideoPlayer />
      </div>
      <div className="flex-shrink-0 flex items-center justify-center">
        <Image
          src="/image/bannerffaa2.jpg"
          alt="Description"
          width={350}
          height={350}
          className="w-[250px] h-auto md:w-[350px]"
        />
      </div>
    </div>
  );
};

export default page;
