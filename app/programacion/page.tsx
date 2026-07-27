import Image from "next/image";
import Card from "@/components/card";
import NosotrosTitle from "@/components/nosotrosTitle";
import Divbar from "@/components/divbar";
const page = () => {
  return (
    // <div className="flex gap-4 flex-col max-w-4xl mx-auto md:min-h-screen mb-10 ">
    <div className="flex gap-4 flex-col max-w-4xl mx-auto md:min-h-screen mb-10 ">
      <div className="flex flex-col items-center justify-center">
        <Image
          src="/image/logoNegro.png"
          alt="Logo FFAA TV"
          width={700}
          height={700}
          className="object-cover md:w-100 md:h-100 w-50 h-50  "
        />
      </div>
      <div className="flex flex-col items-center justify-center">
        <Image
          src="/image/parrilla.jpg"
          alt="Logo FFAA TV"
          width={700}
          height={700}
          className="object-cover md:w-full md:h-full w-full   "
        />
      </div>

      <div className="w-90 md:w-full max-w-4xl mx-auto flex flex-col">
        {/* Noticias */}

        <div className="space-y-6">
          <Divbar />
          <NosotrosTitle text="Noticias" />
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-5">
            <Card />
            <Card />
            <Card />
          </div>
        </div>

        {/* Entretenimiento */}

        <div className="space-y-6 mt-10">
          <Divbar />
          <NosotrosTitle text="Entretenimiento" />
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-5">
            <Card />
            <Card />
            <Card />
          </div>
        </div>

        {/* Institucional */}

        <div className="space-y-6 mt-10">
          <Divbar />
          <NosotrosTitle text="Institucional" />
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-5">
            <Card />
            <Card />
            <Card />
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
