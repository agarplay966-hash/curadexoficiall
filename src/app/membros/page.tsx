import { PageContainer } from "@/components/page-container";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Droplets, FlaskConical, HeartPulse, ShieldQuestion, Stethoscope } from "lucide-react";
import Link from "next/link";

const memberSections = [
  { title: "Fórmulas Naturais do Mês", icon: FlaskConical, href: "#" },
  { title: "Combos Exclusivos Atualizados", icon: Droplets, href: "#" },
  { title: "Receitas de Pomadas Naturais", icon: BookOpen, href: "#" },
  { title: "Exercícios Suaves para Alívio da Dor", icon: HeartPulse, href: "#" },
  { title: "Relatório Personalizado", icon: Stethoscope, href: "#" },
  { title: "Suporte", icon: ShieldQuestion, href: "#" },
];

export default function MembersPage() {
  return (
    <PageContainer className="justify-start pt-12 md:pt-20">
      <div className="w-full max-w-4xl space-y-8">
        <header className="text-center">
          <h1 className="text-4xl font-bold text-primary md:text-5xl">
            Bem-vindo ao seu Painel Curadex
          </h1>
          <p className="mt-2 text-lg text-muted-foreground md:text-xl">
            Acesse aqui todo o seu conteúdo exclusivo.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {memberSections.map((section) => (
            <Link key={section.title} href={section.href} passHref>
              <Card className="flex h-full transform flex-col items-center justify-center p-6 text-center transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <CardHeader className="items-center">
                  <section.icon className="h-12 w-12 text-primary/80" />
                  <CardTitle className="mt-4 text-xl font-semibold text-primary">
                    {section.title}
                  </CardTitle>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
