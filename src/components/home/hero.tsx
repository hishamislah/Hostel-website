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
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const propertyTypes = [
    {
        title: "Modern Student Housing",
        href: "/list?gender=Unisex",
        className: "bg-green-100/20"
    },
    {
        title: "Co-living for Professionals",
        href: "/list?gender=Unisex",
        className: "bg-blue-100/20"
    },
    {
        title: "Managed Apartments",
        href: "/list",
        className: "bg-purple-100/20"
    }
]

export default function Hero() {
  const heroImages = PlaceHolderImages.filter(img => img.id.startsWith('hero-'));

  return (
    <div className="w-full bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 py-8">
                <div className="lg:col-span-8">
                     <div className="relative w-full h-[60vh] md:h-[70vh] lg:h-[80vh] bg-background rounded-lg overflow-hidden">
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
                        <div className="relative z-10 flex h-full flex-col items-start justify-between text-left text-white p-4 md:p-8 lg:p-12">
                            <div className="max-w-xl">
                                <h1 className="font-headline text-4xl font-bold leading-tight tracking-tighter md:text-5xl">
                                    Let&apos;s find a <span className="text-accent">cozy</span> accommodation for you!
                                </h1>
                                <p className="mt-4 max-w-2xl text-lg text-white/90">
                                    Book your hassle-free stay with us, based on what suits you best
                                </p>
                            </div>
                            <div className="w-full">
                                <SearchBox />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-4">
                    {propertyTypes.map((type) => (
                         <Link key={type.title} href={type.href} className="h-full">
                            <Card className={`group relative flex-1 overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${type.className}`}>
                                <CardContent className="p-6 h-full flex flex-col justify-between">
                                    <h3 className="font-headline text-2xl font-bold">{type.title}</h3>
                                    <div className="flex items-center justify-end text-sm font-medium text-primary group-hover:text-accent">
                                        <span>Explore</span>
                                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    </div>
                                </CardContent>
                            </Card>
                         </Link>
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
}
