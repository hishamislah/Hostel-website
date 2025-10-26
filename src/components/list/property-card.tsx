import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Users, Wallet } from 'lucide-react';
import { Property } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import WishlistButton from '../shared/wishlist-button';

type PropertyCardProps = {
  property: Property;
};

export default function PropertyCard({ property }: PropertyCardProps) {
  const genderColor =
    property.genderName === 'Male' ? 'bg-blue-100 text-blue-800' :
    property.genderName === 'Female' ? 'bg-pink-100 text-pink-800' :
    'bg-purple-100 text-purple-800';

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardContent className="p-0">
        <div className="relative">
          <Link href={`/property/${property.residenceId}`}>
            <Image
              src={property.images[0]?.imageUrl || 'https://picsum.photos/seed/placeholder/400/300'}
              alt={property.name}
              width={400}
              height={300}
              className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint="apartment exterior"
            />
          </Link>
          <div className="absolute top-2 right-2">
            <WishlistButton property={property} />
          </div>
          <Badge className={`absolute bottom-2 left-2 ${genderColor}`}>{property.genderName}</Badge>
        </div>
        <div className="p-4">
          <Link href={`/property/${property.residenceId}`}>
            <h3 className="font-headline font-semibold truncate hover:text-primary">{property.name}</h3>
          </Link>
          <p className="flex items-center gap-1 text-sm text-muted-foreground mt-1 truncate">
            <MapPin size={14} /> {property.micromarketName}, {property.cityName}
          </p>

          <div className="mt-3 flex items-center justify-between text-sm">
             <div className="flex items-center gap-1 text-muted-foreground">
                <Users size={14} />
                <span>{property.residenceOccupancies.filter(o => !o.soldOut).map(o => o.occupancyName.split(' ')[0]).join(', ')}</span>
             </div>
          </div>
          
          <div className="mt-4 flex items-center justify-between border-t pt-4">
            <div className="flex items-center gap-1 font-semibold">
                <Wallet size={16} className="text-primary"/>
                <span>Starts from</span>
            </div>
            <p className="text-lg font-bold text-primary">
              ₹{property.startingPrice.toLocaleString()}<span className="text-xs font-normal">/mo*</span>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
