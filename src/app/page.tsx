import Hero from '@/components/home/hero';
import ResidenceTypes from '@/components/home/residence-types';
import { Stats } from '@/components/home/stats';
import { FeatureSections } from '@/components/home/feature-sections';

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <Hero />
      <ResidenceTypes />
      <div className="w-full">
        <Stats />
      </div>
      <div className="mt-12 w-full">
        <FeatureSections />
      </div>
    </div>
  );
}
