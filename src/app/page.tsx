import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import Link from "next/link";

export default function Home() {
  return (
    <main
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-cover bg-center p-8"
      style={{
        backgroundImage: "url('https://f.i.uol.com.br/fotografia/2021/05/17/162125485160a262c3a14bb_1621254851_3x4_md.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/90 to-background"></div>
      <div className="z-10 flex max-w-2xl flex-col items-center gap-6 text-center">
        <Logo />
        <p className="text-lg text-primary/80 md:text-xl">
          A solução natural para reduzir dores articulares, na coluna e nos joelhos.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4">
          <h2 className="text-4xl font-bold text-primary md:text-5xl">
            Comece agora seu tratamento natural
          </h2>
          <p className="text-lg text-primary/80 md:text-xl">
            Responda algumas perguntas e receba uma análise personalizada gratuita.
          </p>
          <Button asChild size="lg" className="mt-6 animate-pulse bg-accent text-accent-foreground hover:bg-accent/90" style={{ animationDuration: '3s' }}>
            <Link href="/quiz/1">Começar Agora</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
