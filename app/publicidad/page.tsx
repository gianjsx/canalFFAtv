import { MailIcon } from "lucide-react";
import { Metadata } from "next";
import { sendEmail } from "@/app/actions/sendEmail";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Publicidad",
  description: "",
};

const sendEmailComponent = async (formData: FormData) => {
  "use server";
  const result = await sendEmail(formData);
  if (!result.success) {
    return console.log("error trying to send the message");
  }
  console.log("the email was send");
  return redirect("/sent");
};

const Page = async () => {
  return (
    <div className="flex gap-4 flex-col max-w-4xl mx-auto md:min-h-180 mb-10 pr-5 pl-5">
      <div className="flex flex-col items-center justify-center"></div>
      <div className="flex flex-col gap-7 items-center justify-center">
        <div className="w-sm md:w-lg pl-5 pr-5">
          <p className="text-justify text-sm md:text-lg">
            Si estás interesado en
            <span className="font-semibold"> pauta publicitaria</span> o
            <span className="font-semibold"> solicitudes de colaboración</span>,
            contacta a nuestro equipo.
          </p>
        </div>
        <div className="flex justify-center gap-5 bg-[#C2B280] rounded-lg md:w-sm w-xs px-4 py-2 text-black font-bold">
          <MailIcon />
          <p>ffaatv.mercadeo@gmail.com</p>
        </div>
        <div className="pl-5 pr-5">
          <form action={sendEmailComponent}>
            <div className="flex p-5 md:w-sm w-xs flex-col gap-5 bg-[#C2B280] rounded-lg ">
              <div className="flex flex-col gap-2">
                <label className="text-white" htmlFor="name">
                  Nombre:
                </label>
                <input
                  className="border bg-white rounded-lg px-4 py-1"
                  type="text"
                  id="name"
                  name="name"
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
                  name="email"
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
                  name="message"
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-[#2F3E1F] cursor-pointer text-white py-2 px-4 rounded-lg"
              >
                Enviar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Page;
