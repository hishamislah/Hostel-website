"use client";

import { useApp } from '@/hooks/use-app';
import PropertyCard from '@/components/list/property-card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

export default function WishlistPage() {
  const { wishlist, user } = useApp();

  if (!user) {
    return (
       <div className="container mx-auto flex flex-col items-center justify-center py-24 text-center">
        <Heart className="h-16 w-16 text-muted-foreground" />
        <h1 className="mt-4 font-headline text-2xl font-bold">Log in to see your wishlist</h1>
        <p className="mt-2 text-muted-foreground">You can create, share, and edit wishlists once you've logged in.</p>
        {/* The login button is in the header, which is sufficient */}
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-headline text-3xl font-bold">Your Wishlist</h1>
      {wishlist.length > 0 ? (
        <>
          <p className="mt-2 text-muted-foreground">{wishlist.length} item(s) saved.</p>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {wishlist.map(property => (
              <PropertyCard key={property.residenceId} property={property} />
            ))}
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-card/80 py-24 text-center mt-8">
          <Heart className="h-16 w-16 text-muted" />
          <h2 className="mt-6 font-headline text-2xl font-semibold">Nothing to see here... yet</h2>
          <p className="mt-2 text-muted-foreground">Click the heart on any property to save it to your wishlist.</p>
          <Button asChild className="mt-6">
            <Link href="/list">Explore Residences</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
