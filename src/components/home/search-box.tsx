"use client";

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useDebounce } from 'use-debounce';
import { Search, MapPin, Building2 } from 'lucide-react';
import { useApp } from '@/hooks/use-app';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Property, City } from '@/lib/types';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

export default function SearchBox() {
  const { properties, search, setSearch } = useApp();
  const router = useRouter();

  const [query, setQuery] = useState('Kottayam');
  const [debouncedQuery] = useDebounce(query, 500);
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

  const handlePropertySelect = (property: Property) => {
    localStorage.setItem('individual', JSON.stringify(property));
    router.push(`/property/${property.residenceId}`);
  }

  const handleSearch = () => {
    setSearch(s => ({ ...s, selectedCity: kottayamCity }));
    localStorage.setItem('selectedCity', JSON.stringify(kottayamCity));
    router.push(`/list?city=${kottayamCity.id}`);
  };

  return (
    <div className="rounded-lg bg-card p-4 shadow-lg border">
        <p className="text-sm font-medium mb-2 text-foreground">Find rooms in Kottayam</p>
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative w-full">
          <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
            <PopoverTrigger asChild>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search in Kottayam"
                  className="pl-10 text-base"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  disabled
                />
              </div>
            </PopoverTrigger>
            {debouncedQuery && debouncedQuery.toLowerCase() !== 'kottayam' && (
              <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
                <Command>
                  <CommandInput placeholder="Search..." className="h-9" />
                  <CommandList>
                    <CommandEmpty>No results found.</CommandEmpty>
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
