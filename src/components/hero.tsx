import Image, { StaticImageData } from 'next/image';

interface HeroProps {
  title: string;
  imgData: StaticImageData;
  imgAlt: string;
}

export default function Hero(props: HeroProps) {
  return (
    <div className="relative h-screen">
      <div className="absolute inset-0 -z-10 h-full w-full">
        <Image
          src={props.imgData}
          alt={props.imgAlt}
          priority
          fill
          style={{ objectFit: 'cover' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900" />
      </div>
      <div className="pt-48 flex justify-center items-center">
        <h1 className="text-6xl text-white">{props.title}</h1>
      </div>
    </div>
  );
}
