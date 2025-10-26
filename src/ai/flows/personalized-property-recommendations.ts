'use server';
/**
 * @fileOverview A personalized property recommendation AI agent.
 *
 * - getPersonalizedPropertyRecommendations - A function that handles the personalized property recommendation process.
 * - PersonalizedPropertyRecommendationsInput - The input type for the getPersonalizedPropertyRecommendations function.
 * - PersonalizedPropertyRecommendationsOutput - The return type for the getPersonalizedPropertyRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedPropertyRecommendationsInputSchema = z.object({
  userInteractions: z
    .string()
    .describe(
      'A string containing the users past interactions with the site, which can be used to infer the users preferences.'
    ),
  wishlistActivity: z.string().describe('A string containing the users wishlist activity.'),
  city: z.string().describe('The current city of the user.'),
});
export type PersonalizedPropertyRecommendationsInput = z.infer<typeof PersonalizedPropertyRecommendationsInputSchema>;

const PersonalizedPropertyRecommendationsOutputSchema = z.object({
  propertyRecommendations: z
    .string()
    .describe('A list of recommended properties based on the users past interactions and wishlist activity.'),
});
export type PersonalizedPropertyRecommendationsOutput = z.infer<typeof PersonalizedPropertyRecommendationsOutputSchema>;

export async function getPersonalizedPropertyRecommendations(
  input: PersonalizedPropertyRecommendationsInput
): Promise<PersonalizedPropertyRecommendationsOutput> {
  return personalizedPropertyRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedPropertyRecommendationsPrompt',
  input: {schema: PersonalizedPropertyRecommendationsInputSchema},
  output: {schema: PersonalizedPropertyRecommendationsOutputSchema},
  prompt: `You are an expert real estate agent specializing in personalized property recommendations.\n\nYou will use this information to recommend properties to the user, and present your findings in a concise list.\n\nPast Interactions: {{{userInteractions}}}\nWishlist Activity: {{{wishlistActivity}}}\nCity: {{{city}}}`,
});

const personalizedPropertyRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedPropertyRecommendationsFlow',
    inputSchema: PersonalizedPropertyRecommendationsInputSchema,
    outputSchema: PersonalizedPropertyRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
