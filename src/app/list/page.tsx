"use client";

import { useSearchParams } from 'next/navigation';
import { useApp } from '@/hooks/use-app';
import { useEffect, useMemo, useState } from 'react';
import { Property } from '@/lib/types';
import PropertyCard from '@/components/list/property-card';
import { Skeleton } from '@/components/ui/skeleton';

export default function ListPage() {
  const { properties, cities, loading } = useApp();
  const searchParams = useSearchParams();

  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);

  const cityId = searchParams.get('city');
  const gender = searchParams.get('gender');
  const cityName = useMemo(() => {
    if (cityId) {
      return cities.find(c => c.id === cityId)?.name;
    }
    return "Kottayam"; // Default to Kottayam
  }, [cities, cityId]);

  useEffect(() => {
    if (!loading) {
      let results = properties.filter(p => p.cityName === 'Kottayam');
      
      if (gender) {
        results = results.filter(p => p.genderName === gender);
      }
      
      setFilteredProperties(results);
    }
  }, [properties, cityName, gender, loading]);

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-headline text-3xl font-bold">
          {`Rooms in ${cityName}`}
        </h1>
        <p className="text-muted-foreground">
          {loading ? 'Searching...' : `${filteredProperties.length} results found`}
        </p>
      </div>
      
      {/* TODO: Add Filters and Map View Here */}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {loading && Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
        {!loading && filteredProperties.map(property => (
          <PropertyCard key={property.residenceId} property={property} />
        ))}
      </div>
      {!loading && filteredProperties.length === 0 && (
         <div className="text-center col-span-full py-16">
            <h2 className="text-2xl font-bold font-headline">No Results Found</h2>
            <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
         </div>
      )}
    </div>
  );
}
