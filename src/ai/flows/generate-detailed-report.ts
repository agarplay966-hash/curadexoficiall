'use server';

/**
 * @fileOverview Generates a detailed report based on the user's quiz answers, including analysis of potential causes,
 * contributing factors, pain intensity visualization, and a professional recommendation for monthly follow-up.
 *
 * - generateDetailedReport - A function that generates the detailed report.
 * - GenerateDetailedReportInput - The input type for the generateDetailedReport function.
 * - GenerateDetailedReportOutput - The return type for the generateDetailedReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDetailedReportInputSchema = z.object({
  painLocation: z.string().describe('The primary location of the user\'s pain.'),
  painDuration: z.string().describe('How long the user has been experiencing the pain.'),
  painWorseningFactors: z.string().describe('Factors that worsen the user\'s pain.'),
  painLevel: z.string().describe('The current level of pain the user is experiencing.'),
  painInterference: z.string().describe('How frequently the pain interferes with the user\'s day.'),
});
export type GenerateDetailedReportInput = z.infer<typeof GenerateDetailedReportInputSchema>;

const GenerateDetailedReportOutputSchema = z.object({
  reportTitle: z.string().describe('The title of the complete evaluation report.'),
  analysisOfCauses: z.string().describe('Detailed analysis of the potential causes of the user\'s pain.'),
  contributingFactors: z.string().describe('Explanation of factors that may be contributing to the pain.'),
  painIntensityVisualization: z
    .string()
    .describe('A progress-bar style visualization of the user\'s pain intensity.'),
  professionalRecommendation: z
    .string()
    .describe('A professional recommendation for monthly follow-up to reduce pain naturally and progressively.'),
});
export type GenerateDetailedReportOutput = z.infer<typeof GenerateDetailedReportOutputSchema>;

export async function generateDetailedReport(
  input: GenerateDetailedReportInput
): Promise<GenerateDetailedReportOutput> {
  return generateDetailedReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDetailedReportPrompt',
  input: {schema: GenerateDetailedReportInputSchema},
  output: {schema: GenerateDetailedReportOutputSchema},
  prompt: `## Relatório Completo de Avaliação - Curadex\n
Você é um médico especialista em dores articulares e musculares, com grande experiência em tratamentos naturais.
Utilize as informações fornecidas pelo usuário para gerar um relatório completo e detalhado sobre a dor do paciente.
O relatório deve conter:

*   Análise detalhada das possíveis causas da dor.
*   Explicação dos fatores que podem estar contribuindo para a dor.
*   Uma visualização gráfica (barra de progresso) da intensidade da dor.
*   Uma recomendação profissional para acompanhamento mensal, visando a redução natural e progressiva da dor.\n\n### Respostas do Questionário do Usuário\n
*   **Local da Dor Principal:** {{{painLocation}}}\n*   **Duração da Dor:** {{{painDuration}}}\n*   **Fatores que Pioram a Dor:** {{{painWorseningFactors}}}\n*   **Nível da Dor Atual:** {{{painLevel}}}\n*   **Frequência da Dor:** {{{painInterference}}}\n\nCom base nessas informações, gere o relatório completo. O título do relatório deve ser "Relatório Completo de Avaliação - Curadex". Inclua uma seção chamada "Recomendação Profissional" com a seguinte frase: "Com base nos seus sintomas, recomendamos um acompanhamento mensal para reduzir dores de forma natural e progressiva.". A visualização da intensidade da dor deve ser descrita textualmente.
\n
ANALISE AS CAUSAS:

CONTRIBUINTES:

INTENSIDADE DA DOR (descreva como uma barra de progresso):

RECOMENDAÇÃO PROFISSIONAL:
Com base nos seus sintomas, recomendamos um acompanhamento mensal para reduzir dores de forma natural e progressiva.
`,
});

const generateDetailedReportFlow = ai.defineFlow(
  {
    name: 'generateDetailedReportFlow',
    inputSchema: GenerateDetailedReportInputSchema,
    outputSchema: GenerateDetailedReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
