'use client';
import { quizQuestions } from '@/lib/quiz-data';
import { Progress } from '@/components/ui/progress';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/logo';

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const questionId = parseInt(pathname.split('/').pop() || '1', 10);
  const progress = (questionId / quizQuestions.length) * 100;

  return (
    <main className="flex min-h-screen w-full flex-col items-center p-4 pt-12 md:p-8 md:pt-20">
      <Logo className="mb-8" />
      <div className="w-full max-w-xl">
        <Progress value={progress} className="mb-8 h-2" />
        {children}
      </div>
    </main>
  );
}
