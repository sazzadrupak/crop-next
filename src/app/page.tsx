import Hero from '@/components/hero';
import HomeImage from '../../public/home.jpg';

export default function Home() {
  return (
    <Hero
      title="Professional Cloud Hosting"
      imgData={HomeImage}
      imgAlt="car factory"
    />
  );
}
