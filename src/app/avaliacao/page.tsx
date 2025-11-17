'use client';

import { PageContainer } from '@/components/page-container';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Video } from 'lucide-react';

export default function SpecialistAnalysisPage() {
  const [showCTA, setShowCTA] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowCTA(true);
    }, 20000); // 20 seconds

    return () => clearTimeout(timer);
  }, []);

  const videoPlaceholder = PlaceHolderImages.find(img => img.id === 'doctor-video');

  return (
    <PageContainer>
      <Card className="w-full max-w-4xl shadow-2xl">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary md:text-4xl">
            Avaliação Especializada para o Seu Caso
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="aspect-video w-full overflow-hidden rounded-lg border-2 border-primary/10 bg-muted">
            {videoPlaceholder ? (
              <>
                {!imageLoaded && (
                   <div className="flex h-full w-full items-center justify-center bg-muted">
                     <Video className="h-16 w-16 animate-pulse text-muted-foreground" />
                   </div>
                )}
                <Image
                  src={videoPlaceholder.imageUrl}
                  alt={videoPlaceholder.description}
                  width={1280}
                  height={720}
                  data-ai-hint={videoPlaceholder.imageHint}
                  className={`transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                  onLoad={() => setImageLoaded(true)}
                  priority
                />
              </>
            ) : (
              <Skeleton className="h-full w-full" />
            )}
          </div>
          <p className="text-lg text-foreground/90 md:text-xl">
            O especialista explica seu caso, causas da dor, o que fazer e como iniciar o tratamento natural.
          </p>
          {showCTA && (
            <div className="animate-in fade-in-50 duration-1000">
              <Button asChild size="lg" className="w-full bg-accent text-lg text-accent-foreground hover:bg-accent/90">
                <Link href="/plano-premium">Quero Acessar Meu Plano Mensal Curadex</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </PageContainer>
  );
}
