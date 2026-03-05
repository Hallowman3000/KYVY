'use server';
/**
 * @fileOverview An AI Style Advisor that provides personalized product or outfit recommendations.
 *
 * - aiStyleAdvisor - A function that provides style recommendations based on user input.
 * - AIStyleAdvisorInput - The input type for the aiStyleAdvisor function.
 * - AIStyleAdvisorOutput - The return type for the aiStyleAdvisor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIStyleAdvisorInputSchema = z.object({
  occasion: z.string().optional().describe('The specific occasion or event for which the user needs styling advice (e.g., "formal dinner", "casual weekend", "business meeting").'),
  preferences: z.string().optional().describe('General style preferences or desired aesthetic (e.g., "minimalist", "classic", "trendy", "comfortable and functional").'),
  currentItems: z.string().optional().describe('Any items the user already has and wants to incorporate into their recommendations.'),
});
export type AIStyleAdvisorInput = z.infer<typeof AIStyleAdvisorInputSchema>;

const AIStyleAdvisorOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      type: z.enum(['product', 'outfit']).describe('The type of recommendation: "product" for a single item, or "outfit" for a complete look.'),
      name: z.string().describe('The name of the recommended product or outfit.'),
      description: z.string().describe('A detailed description of the product or outfit.'),
      reasoning: z.string().describe('The AI\'s reasoning for this recommendation, based on the user\'s input.'),
      items: z.array(
        z.object({
          itemName: z.string().describe('The name of an individual item within an outfit.'),
          itemDescription: z.string().describe('A brief description of the individual item.'),
        })
      ).optional().describe('A list of individual items that make up an outfit recommendation. Only applicable if type is "outfit".'),
    })
  ).describe('A list of personalized product or outfit recommendations.'),
});
export type AIStyleAdvisorOutput = z.infer<typeof AIStyleAdvisorOutputSchema>;

export async function aiStyleAdvisor(input: AIStyleAdvisorInput): Promise<AIStyleAdvisorOutput> {
  return aiStyleAdvisorFlow(input);
}

const aiStyleAdvisorPrompt = ai.definePrompt({
  name: 'aiStyleAdvisorPrompt',
  input: {schema: AIStyleAdvisorInputSchema},
  output: {schema: AIStyleAdvisorOutputSchema},
  prompt: `You are an expert men's style advisor for Kyvy, a premium men's product website. Your goal is to provide personalized and sophisticated product or complete outfit recommendations based on the user's input.

Consider the following details:
{{#if occasion}}
Occasion: {{{occasion}}}
{{/if}}
{{#if preferences}}
Style Preferences: {{{preferences}}}
{{/if}}
{{#if currentItems}}
Current Wardrobe Items to consider: {{{currentItems}}}
{{/if}}

Based on the above, provide 3-5 distinct recommendations. Each recommendation should either be a single product or a complete outfit. For outfits, list the individual items that compose it. Provide a clear reasoning for each suggestion, linking it back to the user's input.

Your response must be a JSON object conforming to the AIStyleAdvisorOutputSchema.`,
});

const aiStyleAdvisorFlow = ai.defineFlow(
  {
    name: 'aiStyleAdvisorFlow',
    inputSchema: AIStyleAdvisorInputSchema,
    outputSchema: AIStyleAdvisorOutputSchema,
  },
  async (input) => {
    const {output} = await aiStyleAdvisorPrompt(input);
    return output!;
  }
);
