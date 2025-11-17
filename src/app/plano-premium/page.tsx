import { PageContainer } from "@/components/page-container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";

const benefits = [
  "Acesso às melhores fórmulas naturais para pomadas",
  "Receitas exclusivas para remédios naturais",
  "Combos atualizados mensalmente",
  "Orientações personalizadas",
  "Redução progressiva da dor",
  "Acompanhamento contínuo",
  "Área exclusiva do membro",
];

export default function PremiumPlanPage() {
  return (
    <PageContainer>
      <Card className="w-full max-w-2xl shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-primary md:text-4xl">
            Plano Mensal Curadex
          </CardTitle>
          <CardDescription className="text-lg md:text-xl">
            Acompanhamento e Fórmulas Naturais
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-left">
          <ul className="space-y-3">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check className="mt-1 h-6 w-6 flex-shrink-0 text-green-500" />
                <span className="text-lg text-foreground/90">{benefit}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-lg border-2 border-primary bg-background p-6 text-center">
            <p className="text-lg font-medium text-muted-foreground">PLANO MENSAL</p>
            <p className="text-5xl font-bold text-primary">
              R$19,90
            </p>
          </div>
        </CardContent>
        <CardFooter>
          <Button asChild size="lg" className="w-full bg-accent text-xl font-bold text-accent-foreground hover:bg-accent/90">
            <Link href="/sucesso">Ativar Meu Plano Agora</Link>
          </Button>
        </CardFooter>
      </Card>
    </PageContainer>
  );
}
