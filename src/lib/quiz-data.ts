export type QuizOption = {
  label: string;
  isOther?: boolean;
};

export type QuizQuestion = {
  id: number;
  question: string;
  key: keyof QuizAnswersMap;
  options: QuizOption[];
};

export type QuizAnswersMap = {
  question1: string;
  question2: string;
  question3: string;
  question4: string;
  question5: string;
  question6: string;
  question7: string;
  question8: string;
  question9: string;
  question10: string;
  question11: string;
  question12: string;
  question13: string;
  question14: string;
  question15: string;
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    key: "question1",
    question: "Onde está sua dor principal?",
    options: [
      { label: "Joelho" },
      { label: "Coluna" },
      { label: "Ombro" },
      { label: "Quadril" },
      { label: "Articulações" },
      { label: "Outro", isOther: true },
    ],
  },
  {
    id: 2,
    key: "question2",
    question: "Há quanto tempo você sente essa dor?",
    options: [
      { label: "Menos de 1 mês" },
      { label: "1 a 6 meses" },
      { label: "6 meses a 1 ano" },
      { label: "Mais de 1 ano" },
      { label: "Outro", isOther: true },
    ],
  },
  {
    id: 3,
    key: "question3",
    question: "A dor apareceu após algum esforço físico ou acidente?",
    options: [
      { label: "Sim, após esforço" },
      { label: "Sim, após acidente" },
      { label: "Não, apareceu de repente" },
      { label: "Não tenho certeza" },
      { label: "Outro", isOther: true },
    ],
  },
  {
    id: 4,
    key: "question4",
    question: "Quanto essa dor atrapalha seu dia a dia?",
    options: [
      { label: "Quase nada" },
      { label: "Um pouco" },
      { label: "Moderadamente" },
      { label: "Muito" },
      { label: "Outro", isOther: true },
    ],
  },
  {
    id: 5,
    key: "question5",
    question: "O que piora sua dor?",
    options: [
      { label: "Movimento" },
      { label: "Ficar parado" },
      { label: "De manhã" },
      { label: "No final do dia" },
      { label: "Outro", isOther: true },
    ],
  },
  {
    id: 6,
    key: "question6",
    question: "O que melhora sua dor?",
    options: [
      { label: "Repouso" },
      { label: "Gelo ou calor" },
      { label: "Medicação" },
      { label: "Alongamento" },
      { label: "Outro", isOther: true },
    ],
  },
  {
    id: 7,
    key: "question7",
    question: "Qual tipo de dor você sente?",
    options: [
      { label: "Aguda / Pontada" },
      { label: "Queimação" },
      { label: "Latejante" },
      { label: "Cansaço / Peso" },
      { label: "Outro", isOther: true },
    ],
  },
  {
    id: 8,
    key: "question8",
    question: "A dor irradia para outras partes do corpo?",
    options: [
      { label: "Sim, para a perna" },
      { label: "Sim, para o braço" },
      { label: "Sim, para as costas" },
      { label: "Não, é localizada" },
      { label: "Outro", isOther: true },
    ],
  },
  {
    id: 9,
    key: "question9",
    question: "Você já fez tratamento antes?",
    options: [
      { label: "Sim, fisioterapia" },
      { label: "Sim, medicação" },
      { label: "Sim, cirurgia" },
      { label: "Não, nunca tratei" },
      { label: "Outro", isOther: true },
    ],
  },
  {
    id: 10,
    key: "question10",
    question: "A dor impede você de realizar atividades simples?",
    options: [
      { label: "Sim, como caminhar" },
      { label: "Sim, para dormir" },
      { label: "Às vezes" },
      { label: "Não impede" },
      { label: "Outro", isOther: true },
    ],
  },
  {
    id: 11,
    key: "question11",
    question: "Você sente inflamação ou inchaço na região?",
    options: [
      { label: "Sim, com frequência" },
      { label: "Às vezes" },
      { label: "Raramente" },
      { label: "Não sinto" },
      { label: "Outro", isOther: true },
    ],
  },
  {
    id: 12,
    key: "question12",
    question: "Com que frequência a dor aparece?",
    options: [
      { label: "Diariamente" },
      { label: "Algumas vezes na semana" },
      { label: "Raramente" },
      { label: "É constante" },
      { label: "Outro", isOther: true },
    ],
  },
  {
    id: 13,
    key: "question13",
    question: "Você sente dificuldade para levantar da cama ou cadeira?",
    options: [
      { label: "Sim, sempre" },
      { label: "Às vezes" },
      { label: "Raramente" },
      { label: "Não sinto dificuldade" },
      { label: "Outro", isOther: true },
    ],
  },
  {
    id: 14,
    key: "question14",
    question: "Você sente rigidez pela manhã?",
    options: [
      { label: "Sim, por mais de 30 min" },
      { label: "Sim, por menos de 30 min" },
      { label: "Raramente" },
      { label: "Não sinto rigidez" },
      { label: "Outro", isOther: true },
    ],
  },
  {
    id: 15,
    key: "question15",
    question: "Qual o seu objetivo com o tratamento?",
    options: [
      { label: "Alívio completo da dor" },
      { label: "Melhorar a mobilidade" },
      { label: "Evitar cirurgia" },
      { label: "Voltar a fazer esportes" },
      { label: "Outro", isOther: true },
    ],
  },
];
