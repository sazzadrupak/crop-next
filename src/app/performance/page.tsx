import Hero from '@/components/hero';
import PerformanceImage from '../../../public/performance.jpg';

export default function PerformancePage() {
  return (
    <Hero
      title="We serve high performance applications"
      imgData={PerformanceImage}
      imgAlt="Performance"
    />
  );
}
