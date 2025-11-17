import { quizQuestions } from '@/lib/quiz-data';
import { QuizQuestionClient } from './quiz-question-client';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return quizQuestions.map((question) => ({
    questionId: question.id.toString(),
  }));
}

export default function QuizQuestionPage({
  params,
}: {
  params: { questionId: string };
}) {
  const questionId = parseInt(params.questionId, 10);
  const question = quizQuestions.find((q) => q.id === questionId);

  if (!question) {
    notFound();
  }

  const isLastQuestion = questionId === quizQuestions.length;

  return (
    <QuizQuestionClient
      question={question}
      isLastQuestion={isLastQuestion}
      nextQuestionId={questionId + 1}
    />
  );
}
