"use client";

import { Heart } from 'lucide-react';
import { useApp } from '@/hooks/use-app';
import { Property } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type WishlistButtonProps = {
  property: Property;
};

export default function WishlistButton({ property }: WishlistButtonProps) {
  const { toggleWishlist, isWishlisted, user, setAuthModalOpen } = useApp();
  const wishlisted = isWishlisted(property.residenceId);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
        setAuthModalOpen(true);
        return;
    }
    toggleWishlist(property);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-9 w-9 rounded-full bg-white/80 hover:bg-white"
      onClick={handleClick}
    >
      <Heart className={cn("h-5 w-5 text-gray-500", wishlisted && "fill-red-500 text-red-500")} />
      <span className="sr-only">Add to wishlist</span>
    </Button>
  );
}
