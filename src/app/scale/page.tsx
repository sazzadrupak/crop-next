import Hero from '@/components/hero';
import ScaleImage from '../../../public/scale.jpg';

export default function ScalePage() {
  return (
    <Hero
      title="Scale your app to infinity"
      imgData={ScaleImage}
      imgAlt="steel factory"
    />
  );
}
