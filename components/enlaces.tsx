import Link from "next/link";
import Image from "next/image";

const enlaces = ({
  name,
  link,
  img,
}: {
  name: string;
  link: string;
  img: string;
}) => {
  return (
    <div className="flex flex-col items-center gap-0">
      <Image
        src={img}
        alt={name}
        width={100}
        height={100}
        className="object-cover"
      />
      <p className="text-black">{name}</p>
      <Link
        href={link}
        aria-label={name}
        className="text-blue-500 hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="text-blue-500 hover:underline">{link}</span>
      </Link>
    </div>
  );
};

export default enlaces;
