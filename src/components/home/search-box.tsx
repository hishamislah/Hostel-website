"use client";

import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDebounce } from 'use-debounce';
import { ChevronsUpDown, Search, MapPin, Building2, BedDouble, Home } from 'lucide-react';
import { useApp } from '@/hooks/use-app';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Property, City, PropertyType } from '@/lib/types';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

const propertyTypes = [
  { value: 'HOUSING', label: 'Housing', icon: <Home className="mr-2 h-4 w-4" /> },
  { value: 'COLIVING', label: 'Co-living', icon: <Building2 className="mr-2 h-4 w-4" /> },
  { value: 'APARTMENT', label: 'Apartment', icon: <BedDouble className="mr-2 h-4 w-4" /> },
];

export default function SearchBox() {
  const { cities, properties, search, setSearch } = useApp();
  const router = useRouter();

  const [query, setQuery] = useState('');
  const [debouncedQuery] = useDebounce(query, 500);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const [selectedType, setSelectedType] = useState<PropertyType | null>(search.propertyType);
  
  const suggestions = useMemo(() => {
    if (!debouncedQuery) return { cities: [], properties: [] };
    const lowerQuery = debouncedQuery.toLowerCase();
    const suggestedCities = cities.filter(c => c.name.toLowerCase().includes(lowerQuery));
    const suggestedProperties = properties
      .filter(p => p.name.toLowerCase().includes(lowerQuery) || p.micromarketName.toLowerCase().includes(lowerQuery))
      .slice(0, 5);
    return { cities: suggestedCities, properties: suggestedProperties };
  }, [debouncedQuery, cities, properties]);

  const handleCitySelect = (city: City) => {
    setSearch(s => ({ ...s, selectedCity: city, query: city.name }));
    setQuery(city.name);
    setIsPopoverOpen(false);
  };
  
  const handlePropertySelect = (property: Property) => {
    localStorage.setItem('individual', JSON.stringify(property));
    router.push(`/property/${property.residenceId}`);
  }

  const handleSearch = () => {
    if (search.selectedCity) {
      localStorage.setItem('selectedCity', JSON.stringify(search.selectedCity));
      if (selectedType) {
        localStorage.setItem('propertyType', selectedType);
      } else {
        localStorage.removeItem('propertyType');
      }
      router.push(`/list?city=${search.selectedCity.id}${selectedType ? `&type=${selectedType}` : ''}`);
    }
  };

  const selectedTypeName = propertyTypes.find(p => p.value === selectedType)?.label || 'Property Type';

  return (
    <div className="rounded-lg bg-card p-4 shadow-lg">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="flex-shrink-0 justify-between md:w-[200px]">
              {selectedTypeName}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-[200px]">
            {propertyTypes.map(type => (
              <DropdownMenuItem key={type.value} onSelect={() => setSelectedType(type.value as PropertyType)}>
                {type.icon}
                {type.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="relative w-full">
          <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
            <PopoverTrigger asChild>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search for a city or residence..."
                  className="pl-10 text-base"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </PopoverTrigger>
            {debouncedQuery && (
              <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
                <Command>
                  <CommandInput placeholder="Search..." className="h-9" />
                  <CommandList>
                    <CommandEmpty>No results found.</CommandEmpty>
                    {suggestions.cities.length > 0 && (
                      <CommandGroup heading="Cities">
                        {suggestions.cities.map(city => (
                          <CommandItem key={city.id} onSelect={() => handleCitySelect(city)}>
                            <MapPin className="mr-2 h-4 w-4" />
                            {city.name}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    )}
                    {suggestions.properties.length > 0 && (
                      <CommandGroup heading="Residences">
                        {suggestions.properties.map(prop => (
                          <CommandItem key={prop.residenceId} onSelect={() => handlePropertySelect(prop)}>
                            <Building2 className="mr-2 h-4 w-4" />
                            <div className="flex flex-col">
                              <span>{prop.name}</span>
                              <span className="text-xs text-muted-foreground">{prop.micromarketName}, {prop.cityName}</span>
                            </div>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    )}
                  </CommandList>
                </Command>
              </PopoverContent>
            )}
          </Popover>
        </div>

        <Button onClick={handleSearch} className="bg-primary hover:bg-primary/90 md:w-auto">
          <Search className="mr-2 h-5 w-5" />
          Search
        </Button>
      </div>
    </div>
  );
}
