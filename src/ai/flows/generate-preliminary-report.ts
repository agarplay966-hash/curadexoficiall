'use server';

/**
 * @fileOverview Generates a preliminary report based on the user's quiz answers.
 *
 * - generatePreliminaryReport - A function that generates the preliminary report.
 * - GeneratePreliminaryReportInput - The input type for the generatePreliminaryReport function.
 * - GeneratePreliminaryReportOutput - The return type for the generatePreliminaryReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePreliminaryReportInputSchema = z.object({
  answers: z.record(z.string(), z.string()).describe('A map of quiz questions to user answers.'),
});
export type GeneratePreliminaryReportInput = z.infer<typeof GeneratePreliminaryReportInputSchema>;

const GeneratePreliminaryReportOutputSchema = z.object({
  report: z.string().describe('The generated preliminary report.'),
});
export type GeneratePreliminaryReportOutput = z.infer<typeof GeneratePreliminaryReportOutputSchema>;

export async function generatePreliminaryReport(input: GeneratePreliminaryReportInput): Promise<GeneratePreliminaryReportOutput> {
  return generatePreliminaryReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePreliminaryReportPrompt',
  input: {schema: GeneratePreliminaryReportInputSchema},
  output: {schema: GeneratePreliminaryReportOutputSchema},
  prompt: `Você respondeu às seguintes perguntas:

{{#each answers}}
- {{@key}}: {{this}}
{{/each}}

Com base nessas respostas, gere um relatório preliminar em português, em estilo de diagnóstico médico, explicando a situação do paciente e identificando os principais pontos a serem considerados. O relatório deve ter no máximo 200 palavras.`,
});

const generatePreliminaryReportFlow = ai.defineFlow(
  {
    name: 'generatePreliminaryReportFlow',
    inputSchema: GeneratePreliminaryReportInputSchema,
    outputSchema: GeneratePreliminaryReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
