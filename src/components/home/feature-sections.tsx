import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Coffee, Users } from 'lucide-react';

const feature1 = PlaceHolderImages.find(img => img.id === 'feature-1');
const feature2 = PlaceHolderImages.find(img => img.id === 'feature-2');
const feature3 = PlaceHolderImages.find(img => img.id === 'feature-3');


const features = [
  {
    icon: <Award className="h-10 w-10 text-primary" />,
    title: 'Not Just Four Walls',
    description: 'We promise a high-on-service, high-on-design and high-on-technology experience to our residents.',
    image: feature1,
  },
  {
    icon: <Coffee className="h-10 w-10 text-primary" />,
    title: 'Common Area',
    description: 'A space for you to relax, unwind, and socialize with your fellow Stanzens after a hard day’s work.',
    image: feature2,
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: 'Never a Dull Moment',
    description: 'Our residents are our family. We host regular movie screenings, sports tournaments, and festival celebrations.',
    image: feature3,
  }
];

export function FeatureSections() {
  return (
    <section className="bg-secondary py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Start Living Your Best Life
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Experience a new way of living that's convenient, comfortable, and community-focused.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="overflow-hidden transition-shadow duration-300 hover:shadow-xl">
              <CardContent className="p-0">
                {feature.image && (
                  <div className="aspect-w-16 aspect-h-9">
                    <Image
                      src={feature.image.imageUrl}
                      alt={feature.image.description}
                      width={600}
                      height={400}
                      className="w-full object-cover"
                      data-ai-hint={feature.image.imageHint}
                    />
                  </div>
                )}
                <div className="p-6 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                        {feature.icon}
                    </div>
                  <h3 className="mt-4 font-headline text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
