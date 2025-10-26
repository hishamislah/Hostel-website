"use client";

import { useState } from 'react';
import { useApp } from '@/hooks/use-app';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getPersonalizedPropertyRecommendations } from '@/ai/flows/personalized-property-recommendations';
import { Wand2, Loader2, Sparkles } from 'lucide-react';

export default function RecommendationTool() {
  const { wishlist, search } = useApp();
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetRecommendations = async () => {
    setLoading(true);
    setRecommendations(null);

    const wishlistActivity = wishlist.length > 0
      ? `User has wishlisted these properties: ${wishlist.map(p => p.name).join(', ')}.`
      : 'User has no wishlist activity yet.';

    const userInteractions = search.selectedCity
      ? `User is currently interested in ${search.selectedCity.name}.`
      : 'User has not searched for a city yet.';

    try {
      const result = await getPersonalizedPropertyRecommendations({
        userInteractions,
        wishlistActivity,
        city: search.selectedCity?.name || 'any city',
      });
      setRecommendations(result.propertyRecommendations);
    } catch (error) {
      console.error('Failed to get recommendations:', error);
      setRecommendations('Sorry, I couldn\'t fetch recommendations at this moment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="bg-card/50 border-2 border-primary/20">
      <CardHeader className="items-center text-center">
        <Sparkles className="h-8 w-8 text-primary" />
        <CardTitle className="font-headline text-2xl">Personalized Recommendations</CardTitle>
        <CardDescription>Let our AI find the perfect stanza for you based on your activity.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <Button onClick={handleGetRecommendations} disabled={loading} size="lg" className="bg-accent hover:bg-accent/90">
          {loading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Wand2 className="mr-2 h-4 w-4" />
          )}
          {loading ? 'Analyzing...' : 'Find My Stanza'}
        </Button>

        {recommendations && (
          <div className="mt-4 w-full rounded-md border bg-background p-4 text-sm">
            <h4 className="mb-2 font-bold font-headline">Here's what we found for you:</h4>
            <p className="whitespace-pre-wrap">{recommendations}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
