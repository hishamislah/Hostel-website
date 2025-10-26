"use client";

import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import SearchBox from './search-box';
import Link from 'next/link';
import { Card, CardContent } from '../ui/card';
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

const propertyTypes = [
  {
    title: 'Modern Student Housing',
    image: 'https://picsum.photos/seed/housing/400/200',
    hint: 'student housing',
    type: 'HOUSING',
  },
  {
    title: 'Co-living for Professionals',
    image: 'https://picsum.photos/seed/coliving/400/200',
    hint: 'professionals co-living',
    type: 'COLIVING',
  },
  {
    title: 'Managed Apartments',
    image: 'https://picsum.photos/seed/apartments/400/200',
    hint: 'apartment building',
    type: 'APARTMENT',
  },
];

export default function Hero() {
  const heroImages = PlaceHolderImages.filter(img => img.id.startsWith('hero-'));
  const router = useRouter();

  const handleCardClick = (type: string) => {
    router.push(`/list?type=${type}`);
  };


  return (
    <div className="w-full bg-background">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left Side */}
          <div className="flex flex-col">
            <h1 className="font-headline text-5xl font-bold leading-tight tracking-tighter md:text-6xl">
              You've got 99 problems, but brokerage ain't one.
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Move in without having to pay a fortune.
            </p>
            <div className="mt-8 max-w-lg">
              <SearchBox />
            </div>
          </div>

          {/* Right Side */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="relative h-96 w-full">
              <Carousel
                className="h-full w-full rounded-lg overflow-hidden"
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
            </div>

            <div className="flex flex-col gap-4">
              {propertyTypes.map(item => (
                <Card 
                  key={item.title} 
                  className="group relative cursor-pointer overflow-hidden rounded-lg transition-shadow hover:shadow-lg"
                  onClick={() => handleCardClick(item.type)}
                >
                  <CardContent className="p-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={400}
                      height={200}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={item.hint}
                    />
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="absolute inset-0 flex flex-col justify-end p-4">
                      <h3 className="font-headline text-lg font-semibold text-white">{item.title}</h3>
                      <div className="mt-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 transition-transform group-hover:translate-x-1">
                        <ArrowRight className="h-5 w-5 text-gray-800" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
