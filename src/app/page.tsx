import Hero from '@/components/home/hero';
import { Stats } from '@/components/home/stats';
import { FeatureSections } from '@/components/home/feature-sections';
import ResidenceTypes from '@/components/home/residence-types';

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <Hero />
      <div className="w-full">
        <Stats />
      </div>
      <ResidenceTypes />
      <div className="mt-12 w-full">
        <FeatureSections />
      </div>
    </div>
  );
}
