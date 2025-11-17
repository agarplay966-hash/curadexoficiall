'use client';

import { generatePreliminaryReport } from '@/ai/flows/generate-preliminary-report';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useQuizStore } from '@/store/quiz-store';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { PageContainer } from '@/components/page-container';
import { quizQuestions } from '@/lib/quiz-data';

export default function PreliminaryReportPage() {
  const { answers } = useQuizStore();
  const [report, setReport] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (Object.keys(answers).length > 0) {
      const allAnswers = Object.entries(answers).reduce(
        (acc, [key, value]) => {
          const question = quizQuestions.find(q => q.key === key);
          if (question) {
            acc[question.question] = String(value);
          }
          return acc;
        },
        {} as Record<string, string>
      );
      
      generatePreliminaryReport({ answers: allAnswers })
        .then((result) => {
          setReport(result.report);
        })
        .catch(() => {
          setError('Não foi possível gerar o relatório. Tente novamente mais tarde.');
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
        setIsLoading(false);
        setError('Nenhuma resposta encontrada para gerar o relatório.');
    }
  }, [answers]);

  const identifiedPoints = Object.entries(answers)
    .map(([key, value]) => {
      const question = quizQuestions.find(q => q.key === key);
      return question ? { question: question.question, answer: value } : null;
    })
    .filter(Boolean);

  return (
    <PageContainer>
      <Card className="w-full max-w-3xl text-left shadow-2xl">
        <CardHeader>
          <CardTitle className="text-center text-3xl font-bold text-primary md:text-4xl">
            Relatório Preliminar do Seu Caso
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-5/6" />
            </div>
          ) : error ? (
            <p className="text-center text-destructive">{error}</p>
          ) : (
            <p className="text-lg text-foreground/90">{report}</p>
          )}

          {identifiedPoints.length > 0 && (
            <div>
              <h3 className="mb-2 text-xl font-semibold text-primary">O que identificamos:</h3>
              <ul className="list-disc space-y-1 pl-5 text-lg text-foreground/80">
                {identifiedPoints.map((point) => (
                  point && <li key={point.question}>
                    <span className="font-semibold">{point.question}</span> {point.answer}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <CardDescription className="pt-4 text-center text-base">
            Este é um relatório preliminar. Para receber uma avaliação completa, continue.
          </CardDescription>
        </CardContent>
        <CardFooter>
          <Button asChild size="lg" className="w-full bg-accent text-lg text-accent-foreground hover:bg-accent/90">
            <Link href="/relatorio-completo">Gerar Relatório Completo</Link>
          </Button>
        </CardFooter>
      </Card>
    </PageContainer>
  );
}
