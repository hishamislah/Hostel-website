// This will be a server component in the future to fetch data.
// For now, it's a client component to read from localStorage as per the brief.
"use client";

import { useEffect, useState } from "react";
import { Property } from "@/lib/types";
import { useApp } from "@/hooks/use-app";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import { MapPin, Users, Wallet, BedDouble, Wind, Tv } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import WishlistButton from "@/components/shared/wishlist-button";

export default function PropertyPage({ params }: { params: { id: string } }) {
  const { properties, loading: appLoading } = useApp();
  const [property, setProperty] = useState<Property | null | undefined>(undefined);
  
  useEffect(() => {
    // Priority 1: localStorage as per brief
    const fromStorage = localStorage.getItem('individual');
    if (fromStorage) {
        const parsed = JSON.parse(fromStorage);
        if(parsed.residenceId === params.id) {
            setProperty(parsed);
            return;
        }
    }
    // Priority 2: Find from context
    if(!appLoading) {
        const fromContext = properties.find(p => p.residenceId === params.id);
        setProperty(fromContext || null);
    }
  }, [params.id, properties, appLoading]);

  if (property === undefined) {
    return (
        <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <Skeleton className="h-8 w-1/2 mb-4" />
            <Skeleton className="h-96 w-full" />
        </div>
    );
  }

  if (property === null) {
    return <div className="container text-center py-16">Property not found.</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-4">
        <h1 className="font-headline text-4xl font-bold">{property.name}</h1>
        <p className="flex items-center gap-1 text-muted-foreground mt-2">
            <MapPin size={16} /> {property.addressResponseDTO.displayAddress}
        </p>
      </div>

      <div className="relative h-[50vh] w-full overflow-hidden rounded-lg">
        <Image
          src={property.images[0]?.imageUrl || 'https://picsum.photos/seed/detail/1200/600'}
          alt={property.name}
          fill
          className="object-cover"
          data-ai-hint="living room"
        />
        <div className="absolute top-4 right-4">
            <WishlistButton property={property} />
        </div>
      </div>
      
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <h2 className="font-headline text-2xl font-bold">About this property</h2>
            <p className="mt-4 text-muted-foreground">{property.seoDescription}</p>

            <div className="mt-6">
                <h3 className="font-headline text-xl font-semibold">Occupancy Options</h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                    {property.residenceOccupancies.map(occ => (
                        <div key={occ.occupancyName} className={`p-4 rounded-lg border ${occ.soldOut ? 'bg-muted/50' : 'bg-card'}`}>
                            <div className="flex items-center gap-2">
                                <BedDouble size={20} className="text-primary" />
                                <h4 className="font-semibold">{occ.occupancyName}</h4>
                            </div>
                            <p className="mt-2 text-lg font-bold text-primary">₹{occ.startingPrice.toLocaleString()}<span className="text-xs font-normal">/mo</span></p>
                            {occ.soldOut && <Badge variant="destructive" className="mt-2">Sold Out</Badge>}
                        </div>
                    ))}
                 </div>
            </div>
             <div className="mt-6">
                <h3 className="font-headline text-xl font-semibold">Amenities</h3>
                 <div className="flex flex-wrap gap-4 mt-4">
                    {property.features.map(feat => feat.enabled && (
                        <Badge key={feat.name} variant="secondary" className="text-base p-2">
                            {feat.name === "AC" && <Wind size={16} className="mr-2"/>}
                            {feat.name.includes("Balcony") && <Tv size={16} className="mr-2"/>}
                            {feat.name}
                        </Badge>
                    ))}
                 </div>
            </div>

        </div>
        <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-lg border bg-card p-6 shadow-sm">
                <p className="text-sm text-muted-foreground">Starting from</p>
                <p className="text-3xl font-bold text-primary">₹{property.startingPrice.toLocaleString()}<span className="text-base font-normal">/month</span></p>
                <Badge className="mt-2">{property.genderName}</Badge>
                 <Button size="lg" className="w-full mt-6 bg-accent hover:bg-accent/90">Schedule a Visit</Button>
                 <Button size="lg" variant="outline" className="w-full mt-2">Unlock Discount</Button>
            </div>
        </div>
      </div>
    </div>
  );
}
