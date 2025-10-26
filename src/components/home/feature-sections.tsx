import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Coffee, Users, Gamepad2, Dumbbell, Sofa } from 'lucide-react';

const feature1 = PlaceHolderImages.find(img => img.id === 'feature-1');
const commonArea1 = PlaceHolderImages.find(img => img.id === 'common-area-1');
const commonArea2 = PlaceHolderImages.find(img => img.id === 'common-area-2');
const commonArea3 = PlaceHolderImages.find(img => img.id === 'common-area-3');
const feature3 = PlaceHolderImages.find(img => img.id === 'feature-3');


const features = [
  {
    icon: <Award className="h-10 w-10 text-primary" />,
    title: 'Not Just Four Walls',
    description: 'We promise a high-on-service, high-on-design and high-on-technology experience to our residents.',
    image: feature1,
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
    <>
      <section className="relative overflow-hidden bg-background py-16">
        <div className="absolute -left-1/4 -top-1/4 h-1/2 w-1/2 rounded-full bg-primary/5" />
        <div className="absolute -right-1/4 -bottom-1/4 h-1/2 w-1/2 rounded-full bg-accent/5" />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center gap-12 lg:flex-row">
                <div className="w-full text-center lg:w-5/12 lg:text-left">
                    <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                        Chill in a <span className="text-accent">common area</span> that's anything but common
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground lg:mx-0">
                        Nope, we don&apos;t try to pass off a few plastic chairs and a TV as a common area. We&apos;ve replaced them with sofas, bean bags and large-screen TVs. And we&apos;ve also added gaming zones, fitness centres and chillout corners as a bonus.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-4 lg:justify-start">
                        <div className="flex items-center gap-2">
                            <Gamepad2 className="h-5 w-5 text-primary" />
                            <span>Gaming Zones</span>
                        </div>
                         <div className="flex items-center gap-2">
                            <Dumbbell className="h-5 w-5 text-primary" />
                            <span>Fitness Centres</span>
                        </div>
                         <div className="flex items-center gap-2">
                            <Sofa className="h-5 w-5 text-primary" />
                            <span>Chillout Corners</span>
                        </div>
                    </div>
                </div>
                <div className="w-full lg:w-7/12">
                    <div className="relative grid grid-cols-2 grid-rows-2 gap-4">
                        <div className="col-span-2 row-span-1 h-full">
                             {commonArea1 && (
                                <Image 
                                    src={commonArea1.imageUrl} 
                                    alt={commonArea1.description} 
                                    width={600} 
                                    height={400} 
                                    className="h-full w-full rounded-lg object-cover shadow-lg"
                                    data-ai-hint={commonArea1.imageHint} 
                                />
                             )}
                        </div>
                        <div className="col-span-1 row-span-1">
                             {commonArea2 && (
                                <Image 
                                    src={commonArea2.imageUrl} 
                                    alt={commonArea2.description} 
                                    width={400} 
                                    height={400} 
                                    className="h-full w-full rounded-lg object-cover shadow-lg"
                                    data-ai-hint={commonArea2.imageHint}
                                />
                            )}
                        </div>
                        <div className="col-span-1 row-span-1">
                             {commonArea3 && (
                                <Image 
                                    src={commonArea3.imageUrl} 
                                    alt={commonArea3.description} 
                                    width={400} 
                                    height={400} 
                                    className="h-full w-full rounded-lg object-cover shadow-lg"
                                    data-ai-hint={commonArea3.imageHint} 
                                />
                             )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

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
          <div className="mt-12 grid gap-8 md:grid-cols-1 lg:grid-cols-2">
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
    </>
  );
}
