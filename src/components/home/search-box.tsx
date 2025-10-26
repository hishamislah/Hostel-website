"use client";

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useDebounce } from 'use-debounce';
import { Search, MapPin, Building2, BedDouble } from 'lucide-react';
import { useApp } from '@/hooks/use-app';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Property, City, PropertyType } from '@/lib/types';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";


const propertyTypes: {label: string, value: PropertyType}[] = [
    { label: "Modern Student Housing", value: "HOUSING" },
    { label: "Co-living for Professionals", value: "COLIVING" },
    { label: "Managed Apartments", value: "APARTMENT" }
]

export default function SearchBox() {
  const { properties, search, setSearch } = useApp();
  const router = useRouter();

  const [query, setQuery] = useState('');
  const [debouncedQuery] = useDebounce(query, 300);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  
  const kottayamCity: City = { id: '623de22b-232a-4a25-8608-f2b7f0842004', name: 'Kottayam' };

  const suggestions = useMemo(() => {
    if (!debouncedQuery) return { properties: [] };
    const lowerQuery = debouncedQuery.toLowerCase();
    const suggestedProperties = properties
      .filter(p => p.cityName.toLowerCase() === 'kottayam' && (p.name.toLowerCase().includes(lowerQuery) || p.micromarketName.toLowerCase().includes(lowerQuery)))
      .slice(0, 5);
    return { properties: suggestedProperties };
  }, [debouncedQuery, properties]);
  
  const handlePropertyTypeChange = (value: PropertyType) => {
    setSearch(s => ({ ...s, propertyType: value }));
  };

  const handlePropertySelect = (property: Property) => {
    localStorage.setItem('individual', JSON.stringify(property));
    router.push(`/property/${property.residenceId}`);
  }

  const handleSearch = () => {
    setSearch(s => ({ ...s, selectedCity: kottayamCity, query: debouncedQuery }));
    localStorage.setItem('selectedCity', JSON.stringify(kottayamCity));
    router.push(`/list?city=${kottayamCity.id}`);
  };

  return (
    <div className="rounded-lg bg-card p-2 shadow-lg border">
      <div className="flex flex-col gap-2 md:flex-row md:items-center">
        <div className="w-full md:w-1/3">
            <Select onValueChange={handlePropertyTypeChange}>
                <SelectTrigger className="w-full border-0 focus:ring-0 focus:ring-offset-0 h-14">
                    <div className='text-left'>
                        <p className="text-xs text-muted-foreground">Property Type</p>
                        <SelectValue placeholder="Select space" />
                    </div>
                </SelectTrigger>
                <SelectContent>
                    {propertyTypes.map(pt => (
                        <SelectItem key={pt.value} value={pt.value}>{pt.label}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
        <div className="relative w-full md:flex-1">
          <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
            <PopoverTrigger asChild>
                <div className='relative'>
                    <Input
                        type="text"
                        placeholder="Enter city / residence name"
                        className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 h-14 pl-10"
                        value={query}
                        onChange={(e) => {
                            setQuery(e.target.value);
                            if (e.target.value) setIsPopoverOpen(true);
                            else setIsPopoverOpen(false);
                        }}
                    />
                     <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                </div>
            </PopoverTrigger>
            {debouncedQuery && (
              <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
                <Command>
                  <CommandEmpty>No results found.</CommandEmpty>
                  {suggestions.properties.length > 0 && (
                      <CommandList>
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
                      </CommandList>
                    )}
                </Command>
              </PopoverContent>
            )}
          </Popover>
        </div>

        <Button onClick={handleSearch} className="bg-primary hover:bg-primary/90 md:w-auto h-12 px-6">
          <Search className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
