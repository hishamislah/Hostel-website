"use client";

import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Users, User, UserCog } from 'lucide-react';
import { useApp } from '@/hooks/use-app';

const types = [
  {
    name: 'Boys-only',
    icon: <UserCog className="h-8 w-8 text-blue-500" />,
    description: 'Exclusive stays for men',
    param: 'Male',
  },
];

export default function ResidenceTypes() {
  const router = useRouter();
  const { search } = useApp();

  const handleTypeSelect = (gender: string) => {
    // Hardcode Kottayam as it is the only city
    const kottayamCity = { id: '623de22b-232a-4a25-8608-f2b7f0842004', name: 'Kottayam' };
    router.push(`/list?city=${kottayamCity.id}&gender=${gender}`);
  };

  return (
    <section className="w-full bg-background py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 justify-center md:grid-cols-1 max-w-sm mx-auto">
          {types.map((type) => (
            <Card
              key={type.name}
              className="group cursor-pointer overflow-hidden text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              onClick={() => handleTypeSelect(type.param)}
            >
              <CardContent className="p-6">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                  {type.icon}
                </div>
                <h3 className="mt-4 font-headline text-xl font-semibold">{type.name}</h3>
                <p className="mt-1 text-muted-foreground">{type.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
