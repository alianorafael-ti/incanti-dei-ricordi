import type { RicordiExperience } from "@/types/il-libro-dei-ricordi";

export const memoriasDo1C: RicordiExperience = {
  id: "memorias-do-1c",

  music: "/audio/demonstracoes/modelo-padrao/simplicity.mp3",

  cover: {
    title: "Memórias do 1º C",
    subtitle: "AEJA Mackenzie • 2026",
    dedication: "Uma história que escrevemos juntos",
  },

  chapters: [
        {
  id: "introducao",
  title: "Nossa história",
  paragraphs: [
    "Cada um de nós chegou ao Mackenzie trazendo consigo uma história, sonhos e motivos diferentes para recomeçar.",
    "Ao longo deste ano, compartilhamos desafios, descobertas, conquistas e momentos especiais.",
    "Este pequeno livro é uma homenagem à nossa turma e às lembranças que construímos juntos.",
  ],
  hidePhoto: true,
  inscription: {
    title: "1º C",
    subtitle: "Noturno",
    institution: "Mackenzie",
    year: "2026",
  },
},
    {
  id: "sarau-literario",
  title: "Sarau Literário",
  titlePlacement: "photo",
  paragraphs: [
        "Entre palavras, sentimentos e descobertas, compartilhamos momentos que ficarão guardados em nossa memória.",
        "Mais do que colegas de classe, fomos companheiros de uma mesma caminhada.",
      ],
      photo: {
        src: "/images/cartoes/memorias-do-1c/sarau-literario.webp",
        alt: "Turma do 1º C no Sarau Literário",
        caption: "Memórias que permanecem.",
      },
    },
    {
  id: "feira-das-nacoes",
  title: "Feira das Nações",
  subtitle: "Equador",
  titlePlacement: "photo",
  paragraphs: [
  "Mais do que conhecimento, este ano nos proporcionou amizades, conquistas e lembranças que levaremos conosco.",
  "Minha gratidão a cada um de vocês por fazer parte desta história.",
  "Que o Natal encha nossos corações de paz e esperança, e que 2027 seja um ano de grandes realizações.",
  "Feliz Natal e um abençoado Ano Novo!",
  "Com carinho, Aliano Rafael.",
],
      photo: {
        src: "/images/cartoes/memorias-do-1c/feira-das-nacoes.webp",
        alt: "Turma do 1º C na Feira das Nações",
        caption: "Juntos, escrevemos nossa história.",
      },
    },
  ],
};
