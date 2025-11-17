import { PageContainer } from "@/components/page-container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <PageContainer>
      <Card className="w-full max-w-lg shadow-2xl">
        <CardHeader className="items-center">
          <CheckCircle2 className="h-16 w-16 text-green-500" />
          <CardTitle className="text-3xl font-bold text-primary md:text-4xl">
            Pagamento Confirmado!
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-center text-lg text-foreground/90 md:text-xl">
            Seu acesso ao Plano Curadex foi liberado. Verifique seu e-mail com as instruções completas para começar a usar.
          </p>
          <Button asChild size="lg" className="w-full bg-accent text-lg text-accent-foreground hover:bg-accent/90">
            <Link href="/membros">Acessar Área do Membro</Link>
          </Button>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
