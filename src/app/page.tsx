import Hero from '@/components/home/hero';
import { Stats } from '@/components/home/stats';
import { FeatureSections } from '@/components/home/feature-sections';
import { Card, CardContent } from '@/components/ui/card';
import { UserCog } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <Hero />
      <section className="w-full bg-background py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-center">
                 <Card
                    key="Boys-only"
                    className="group cursor-pointer overflow-hidden text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 max-w-sm"
                    >
                    <Link href="/list?gender=Male">
                        <CardContent className="p-6">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                                <UserCog className="h-8 w-8 text-blue-500" />
                            </div>
                            <h3 className="mt-4 font-headline text-xl font-semibold">Boys Hostel</h3>
                            <p className="mt-1 text-muted-foreground">Exclusive stays for men in Kottayam</p>
                        </CardContent>
                    </Link>
                </Card>
            </div>
        </div>
      </section>
      <div className="w-full">
        <Stats />
      </div>
      <div className="mt-12 w-full">
        <FeatureSections />
      </div>
    </div>
  );
}
