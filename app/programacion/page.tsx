import Image from "next/image";
import Card from "@/components/card";
import NosotrosTitle from "@/components/nosotrosTitle";
import Divbar from "@/components/divbar";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Programacion",

  description: "",
};

const noticiero = [
  {
    id: 1,
    titulo: "Informativo FFAA TV",
    horario: "6:00 AM | 12:00 MD | 7:00 PM",
    descripcion: "Noticieros y acontecer nacional",
    descripcion2: "Lunes a Viernes",
    img: "/image/web/informativo.jpg",
  },
  {
    id: 2,
    titulo: "Hablemos De",
    horario: "8:00 AM",
    descripcion: "Foro de Entrevistas",
    descripcion2: "Martes y Jueves",
    img: "/image/web/hablemos.jpg",
  },
  {
    id: 3,
    titulo: "Informativo Fin de Semana",
    horario: "12:00 MD",
    descripcion: "Resumen de noticias",
    descripcion2: "Sábados",
    img: "/image/web/informativo.jpg",
  },
];

const entretenimiento = [
  {
    id: 4,
    titulo: "Qué Mañana",
    horario: "9:00 AM",
    descripcion: "Revista Matutina",
    descripcion2: "Lunes a Viernes",
    img: "/image/web/quemanana.jpg",
  },
  {
    id: 5,
    titulo: "Entre Nos",
    horario: "2:00 PM",
    descripcion: "Temas de opinión",
    descripcion2: "Lunes a Viernes",
    img: "/image/web/entrenos.jpg",
  },
  {
    id: 6,
    titulo: "La Jugada",
    horario: "3:00 PM",
    descripcion: "Deportes",
    descripcion2: "Lunes, Miércoles y Viernes",
    img: "/image/web/lajugada.jpg",
  },
  {
    id: 7,
    titulo: "Reflexiones",
    horario: "8:00 AM",
    descripcion: "Orientación Cristiana",
    descripcion2: "Lunes, Miércoles y Viernes",
    img: "/image/web/reflexionex.jpg",
  },
  {
    id: 8,
    titulo: "Épocas del Recuerdo",
    horario: "2:00 PM",
    descripcion: "Música Clásica",
    descripcion2: "Sábados y Domingos",
    img: "/image/web/epocas.jpg",
  },
  {
    id: 9,
    titulo: "A Todo Galope",
    horario: "4:00 PM",
    descripcion: "Música Ranchera y de Banda",
    descripcion2: "Sábados y Domingos",
    img: "/image/web/atodogalope.jpg",
  },
];

const institucional = [
  {
    id: 10,
    titulo: "Proyecciones Militares",
    horario: "SÁBADOS 10:00 AM",
    descripcion: "Acontecer de las Fuerzas Armadas",
    descripcion2: "Repetición Domingos 12:00 MD",
    img: "/image/web/ffaapm.jpg",
  },
  {
    id: 11,
    titulo: "El Centinela",
    horario: "3:00 PM",
    descripcion: "Noticias Ejército de Honduras",
    descripcion2: "Martes y Jueves",
    img: "/image/web/ejercito.jpg",
  },
  {
    id: 12,
    titulo: "Alto y Claro",
    horario: "1:00 PM",
    descripcion: "Noticias Fuerza Aérea Hondureña",
    descripcion2: "Lunes y Viernes",
    img: "/image/web/fah.jpg",
  },
  {
    id: 13,
    titulo: "Guardianes de la Costa",
    horario: "1:00 PM",
    descripcion: "Noticias Fuerza Naval de Honduras",
    descripcion2: "Martes",
    img: "/image/web/fnh.jpg",
  },
  {
    id: 14,
    titulo: "PMOP Reporta",
    horario: "1:00 PM",
    descripcion: "Operaciones Policía Militar",
    descripcion2: "Miércoles",
    img: "/image/web/pmop.jpg",
  },
];
const cards = [
  { id: 1, title: "Card One", text: "Description here" },
  { id: 2, title: "Card Two", text: "Description here" },
  { id: 3, title: "Card Three", text: "Description here" },
];

const page = () => {
  return (
    <div className="flex gap-4 flex-col max-w-4xl mx-auto md:min-h-screen mb-10 ">
      <div className="flex flex-col items-center justify-center">
        <Image
          src="/image/logoNegro.png"
          alt="Canal FFAA TV"
          width={700}
          height={700}
          className="object-cover md:w-100 md:h-100 w-50 h-50  "
        />
      </div>

      <div className="w-90 md:w-full max-w-4xl mx-auto flex flex-col">
        {/* Noticias */}
        <div className="space-y-6">
          <Divbar />
          <NosotrosTitle text="Noticias" />
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none md:grid md:grid-cols-3 md:overflow-visible">
            {noticiero.map((noti) => (
              <Card
                key={noti.id}
                titulo={noti.titulo}
                horario={noti.horario}
                descripcion={noti.descripcion}
                descripcion2={noti.descripcion2}
                img={noti.img}
              />
            ))}
          </div>
        </div>

        {/* Entretenimiento */}
        <div className="space-y-6 mt-10">
          <Divbar />
          <NosotrosTitle text="Entretenimiento" />
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none md:grid md:grid-cols-3 md:overflow-visible">
            {entretenimiento.map((entre) => (
              <Card
                key={entre.id}
                titulo={entre.titulo}
                horario={entre.horario}
                descripcion={entre.descripcion}
                descripcion2={entre.descripcion2}
                img={entre.img}
              />
            ))}
          </div>
        </div>

        {/* Institucional */}

        <div className="space-y-6 mt-10">
          <Divbar />
          <NosotrosTitle text="Institucional" />
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none md:grid md:grid-cols-3 md:overflow-visible">
            {institucional.map((insti) => (
              <Card
                key={insti.id}
                titulo={insti.titulo}
                horario={insti.horario}
                descripcion={insti.descripcion}
                descripcion2={insti.descripcion2}
                img={insti.img}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
