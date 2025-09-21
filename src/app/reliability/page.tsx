import Hero from '@/components/hero';
import ReliabilityImage from '../../../public/reliability.jpg';

export default function ReliabilityPage() {
  return (
    <Hero
      title="Super high reliability hosting"
      imgData={ReliabilityImage}
      imgAlt="Reliability"
    />
  );
}
