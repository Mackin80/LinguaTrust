// A Genkit Flow that adapts CSS to support different languages, handling text direction (RTL vs LTR).

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CssAdaptationInputSchema = z.object({
  originalCss: z.string().describe('The original CSS code to adapt.'),
  language: z.string().describe('The target language for CSS adaptation.'),
});
export type CssAdaptationInput = z.infer<typeof CssAdaptationInputSchema>;

const CssAdaptationOutputSchema = z.string().describe('The adapted CSS code for the target language.');
export type CssAdaptationOutput = z.infer<typeof CssAdaptationOutputSchema>;

export async function adaptCss(input: CssAdaptationInput): Promise<CssAdaptationOutput> {
  return adaptCssFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cssAdaptationPrompt',
  input: {schema: CssAdaptationInputSchema},
  output: {schema: CssAdaptationOutputSchema},
  prompt: `You are a CSS expert. Adapt the following CSS code to properly support the "{{language}}" language, paying particular attention to text direction (RTL vs LTR) and any other language-specific considerations.\n\nCSS code:\n\n{{{originalCss}}}`,
});

const adaptCssFlow = ai.defineFlow(
  {
    name: 'adaptCssFlow',
    inputSchema: CssAdaptationInputSchema,
    outputSchema: CssAdaptationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
