'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing contextual AI guidance to users.
 *
 * The flow uses a prompt to generate tips and insights based on user profile data.
 * It exports the `provideContextualAiGuidance` function to trigger the flow.
 *
 * @fileOverview A plant problem diagnosis AI agent.
 *  - provideContextualAiGuidance - A function that handles the contextual AI guidance process.
 *  - ProvideContextualAiGuidanceInput - The input type for the provideContextualAiGuidance function.
 *  - ProvideContextualAiGuidanceOutput - The return type for the provideContextualAiGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideContextualAiGuidanceInputSchema = z.object({
  profileSummary: z
    .string()
    .describe('A summary of the user profile, including skills, experience, and goals.'),
  currentSection: z
    .string()
    .describe(
      'The current section or page the user is on within the platform (e.g., Skill-Graph Dashboard, Job Matching Interface).'
    ),
});
export type ProvideContextualAiGuidanceInput = z.infer<typeof ProvideContextualAiGuidanceInputSchema>;

const ProvideContextualAiGuidanceOutputSchema = z.object({
  guidanceText: z
    .string()
    .describe('Contextual AI guidance text tailored to the user profile and current section.'),
});
export type ProvideContextualAiGuidanceOutput = z.infer<typeof ProvideContextualAiGuidanceOutputSchema>;

export async function provideContextualAiGuidance(input: ProvideContextualAiGuidanceInput): Promise<ProvideContextualAiGuidanceOutput> {
  return provideContextualAiGuidanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideContextualAiGuidancePrompt',
  input: {schema: ProvideContextualAiGuidanceInputSchema},
  output: {schema: ProvideContextualAiGuidanceOutputSchema},
  prompt: `You are an AI assistant providing helpful tips and insights to users of a professional skills platform.

  Based on the user's profile summary and the current section they are on, provide relevant and actionable guidance.

  Profile Summary: {{{profileSummary}}}
  Current Section: {{{currentSection}}}

  Guidance:`,
});

const provideContextualAiGuidanceFlow = ai.defineFlow(
  {
    name: 'provideContextualAiGuidanceFlow',
    inputSchema: ProvideContextualAiGuidanceInputSchema,
    outputSchema: ProvideContextualAiGuidanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
