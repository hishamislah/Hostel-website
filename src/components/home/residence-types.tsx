"use client";

import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Users, User, UserCog } from 'lucide-react';
import Link from 'next/link';

const types = [
    {
        name: 'Co-ed',
        icon: <Users className="h-8 w-8 text-purple-500" />,
        description: 'Stays for everyone',
        param: 'Unisex'
    },
    {
        name: 'Girls-only',
        icon: <User className="h-8 w-8 text-pink-500" />,
        description: 'Exclusive stays for women',
        param: 'Female'
    },
    {
        name: 'Boys-only',
        icon: <UserCog className="h-8 w-8 text-blue-500" />,
        description: 'Exclusive stays for men',
        param: 'Male',
    },
];

export default function ResidenceTypes() {
  const router = useRouter();

  const handleTypeSelect = (gender: string) => {
    // Hardcode Kottayam as it is the only city
    const kottayamCityId = '623de22b-232a-4a25-8608-f2b7f0842004';
    router.push(`/list?city=${kottayamCityId}&gender=${gender}`);
  };

  return (
    <section className="w-full bg-background py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
