'use client';

import { generateDetailedReport, type GenerateDetailedReportOutput } from '@/ai/flows/generate-detailed-report';
import { PageContainer } from '@/components/page-container';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { useQuizStore } from '@/store/quiz-store';
import { FileText, Activity, Layers, UserCheck } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const painLevelToProgress = (level: string | undefined): number => {
  if (!level) return 50;
  if (level.includes('Quase nada')) return 10;
  if (level.includes('Um pouco')) return 30;
  if (level.includes('Moderadamente')) return 60;
  if (level.includes('Muito')) return 90;
  return 50;
};

export default function CompleteReportPage() {
  const { answers } = useQuizStore();
  const [report, setReport] = useState<GenerateDetailedReportOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const { question1, question2, question4, question5, question12 } = answers;

    if (!question1 || !question2 || !question4 || !question5 || !question12) {
      setError('Respostas do quiz incompletas. Por favor, reinicie o processo.');
      setIsLoading(false);
      return;
    }

    generateDetailedReport({
      painLocation: question1,
      painDuration: question2,
      painWorseningFactors: question5,
      painLevel: question4,
      painInterference: question12,
    })
      .then(setReport)
      .catch(() => setError('Não foi possível gerar o relatório detalhado. Tente novamente.'))
      .finally(() => setIsLoading(false));
  }, [answers]);

  const painProgress = painLevelToProgress(answers.question4);

  const ReportSection = ({ icon: Icon, title, children }: { icon: React.ElementType, title: string, children: React.ReactNode }) => (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <Icon className="h-6 w-6 text-primary" />
        <h3 className="text-2xl font-semibold text-primary">{title}</h3>
      </div>
      <div className="pl-9 text-lg text-foreground/90">{children}</div>
    </div>
  );

  return (
    <PageContainer>
      <Card className="w-full max-w-4xl text-left shadow-2xl">
        <CardHeader className="text-center">
          <FileText className="mx-auto h-12 w-12 text-primary/80" />
          <CardTitle className="text-3xl font-bold text-primary md:text-4xl">
            {isLoading ? <Skeleton className="mx-auto h-10 w-3/4" /> : report?.reportTitle || 'Relatório Completo de Avaliação'}
          </CardTitle>
          <CardDescription className="text-lg">
            Análise detalhada baseada nas suas respostas.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 p-6 md:p-8">
          {isLoading ? (
            <div className="space-y-8">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          ) : error ? (
            <p className="text-center text-destructive">{error}</p>
          ) : report ? (
            <>
              <ReportSection icon={Activity} title="Análise das Possíveis Causas">
                <p>{report.analysisOfCauses}</p>
              </ReportSection>
              <Separator />
              <ReportSection icon={Layers} title="Fatores Contribuintes">
                <p>{report.contributingFactors}</p>
              </ReportSection>
              <Separator />
              <ReportSection icon={Activity} title="Visualização da Intensidade da Dor">
                <p className="mb-2">{report.painIntensityVisualization}</p>
                <Progress value={painProgress} className="h-4" />
                <div className="mt-1 flex justify-between text-sm text-muted-foreground">
                  <span>Baixa</span>
                  <span>Moderada</span>
                  <span>Alta</span>
                </div>
              </ReportSection>
              <Separator />
               <div className="rounded-lg border border-primary/20 bg-background p-4">
                <ReportSection icon={UserCheck} title="Recomendação Profissional">
                  <p className="font-semibold">{report.professionalRecommendation}</p>
                </ReportSection>
              </div>
            </>
          ) : null}
        </CardContent>
        <CardFooter>
          <Button asChild size="lg" className="w-full bg-accent text-lg text-accent-foreground hover:bg-accent/90">
            <Link href="/avaliacao">Assista à Análise do Especialista</Link>
          </Button>
        </CardFooter>
      </Card>
    </PageContainer>
  );
}
