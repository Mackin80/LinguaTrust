// A Genkit Flow that translates the entire homepage content to a different language.

'use server';

/**
 * @fileOverview A Genkit Flow that translates the entire homepage content to a different language.
 *
 * - translateHomepage - A function that handles the homepage translation process.
 * - TranslateHomepageInput - The input type for the translateHomepage function.
 * - TranslateHomepageOutput - The return type for the translateHomepage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateHomepageInputSchema = z.object({
  htmlContent: z.string().describe('The HTML content of the homepage to translate.'),
  targetLanguage: z.string().describe('The target language to translate the homepage content to.'),
});
export type TranslateHomepageInput = z.infer<typeof TranslateHomepageInputSchema>;

const TranslateHomepageOutputSchema = z.object({
  translatedHtmlContent: z.string().describe('The translated HTML content of the homepage.'),
});
export type TranslateHomepageOutput = z.infer<typeof TranslateHomepageOutputSchema>;

export async function translateHomepage(input: TranslateHomepageInput): Promise<TranslateHomepageOutput> {
  return translateHomepageFlow(input);
}

const translateHomepagePrompt = ai.definePrompt({
  name: 'translateHomepagePrompt',
  input: {schema: TranslateHomepageInputSchema},
  output: {schema: TranslateHomepageOutputSchema},
  prompt: `You are a translation expert. You will receive HTML content and your job is to translate it to the target language. Do not change the HTML structure or CSS styling.

HTML Content: {{{htmlContent}}}

Target Language: {{{targetLanguage}}}`,
});

const translateHomepageFlow = ai.defineFlow(
  {
    name: 'translateHomepageFlow',
    inputSchema: TranslateHomepageInputSchema,
    outputSchema: TranslateHomepageOutputSchema,
  },
  async input => {
    const {output} = await translateHomepagePrompt(input);
    return output!;
  }
);
