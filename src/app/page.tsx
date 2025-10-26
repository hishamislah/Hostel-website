import Hero from '@/components/home/hero';
import SearchBox from '@/components/home/search-box';
import RecommendationTool from '@/components/home/recommendation-tool';
import { FeatureSections } from '@/components/home/feature-sections';

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full">
        <Hero />
        <div className="absolute -bottom-16 left-1/2 w-full max-w-4xl -translate-x-1/2 transform px-4">
          <SearchBox />
        </div>
      </div>
      <div className="mt-24 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <RecommendationTool />
      </div>
      <div className="mt-12 w-full">
        <FeatureSections />
      </div>
    </div>
  );
}
