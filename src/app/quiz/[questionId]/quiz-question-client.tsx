'use client';

import type { QuizQuestion } from '@/lib/quiz-data';
import { useQuizStore } from '@/store/quiz-store';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export function QuizQuestionClient({
  question,
  isLastQuestion,
  nextQuestionId,
}: {
  question: QuizQuestion;
  isLastQuestion: boolean;
  nextQuestionId: number;
}) {
  const router = useRouter();
  const { setAnswer } = useQuizStore();
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [otherValue, setOtherValue] = useState('');

  const handleOptionClick = (value: string, isOther: boolean = false) => {
    if (isOther) {
      setShowOtherInput(true);
    } else {
      setAnswer(question.key, value);
      navigateToNext();
    }
  };

  const handleOtherSubmit = () => {
    if (otherValue.trim()) {
      setAnswer(question.key, otherValue.trim());
      navigateToNext();
    }
  };

  const navigateToNext = () => {
    if (isLastQuestion) {
      router.push('/relatorio-preliminar');
    } else {
      router.push(`/quiz/${nextQuestionId}`);
    }
  };

  return (
    <Card className="w-full border-2 border-primary/20 shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl text-primary md:text-3xl">
          {question.question}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {showOtherInput ? (
          <div className="flex flex-col gap-4 text-left">
            <Label htmlFor="other-input" className="text-lg">Descreva sua dor:</Label>
            <Textarea
              id="other-input"
              value={otherValue}
              onChange={(e) => setOtherValue(e.target.value)}
              placeholder="Digite aqui..."
              className="min-h-[120px] text-lg"
            />
            <Button onClick={handleOtherSubmit} size="lg" className="w-full text-lg">
              Continuar
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {question.options.map((option) => (
              <Button
                key={option.label}
                variant="outline"
                size="lg"
                className="h-auto min-h-[60px] whitespace-normal py-4 text-lg"
                onClick={() => handleOptionClick(option.label, option.isOther)}
              >
                {option.label}
              </Button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
