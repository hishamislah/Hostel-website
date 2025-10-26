"use client";

import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import SearchBox from './search-box';

export default function Hero() {
  const heroImages = PlaceHolderImages.filter(img => img.id.startsWith('hero-'));

  return (
    <div className="relative w-full h-[60vh] md:h-[70vh] lg:h-[80vh] bg-background">
      <Carousel
        className="absolute inset-0 h-full w-full"
        plugins={[Autoplay({ delay: 3000 })]}
        opts={{ loop: true }}
      >
        <CarouselContent className="h-full">
          {heroImages.map(image => (
            <CarouselItem key={image.id} className="h-full">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover"
                data-ai-hint={image.imageHint}
                priority
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-start justify-center text-left text-white p-4 md:p-8 lg:p-16">
        <div className="max-w-xl">
            <h1 className="font-headline text-4xl font-bold leading-tight tracking-tighter md:text-6xl">
            Your Ideal Stay in Kottayam Awaits
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/90">
            Comfortable and affordable living for students and professionals.
            </p>
            <div className="mt-8 w-full">
            <SearchBox />
            </div>
        </div>
      </div>
    </div>
  );
}
