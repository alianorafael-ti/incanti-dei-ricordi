import type { RicordiExperience } from "@/types/il-libro-dei-ricordi";

export const modeloPadrao: RicordiExperience = {
  id: "il-libro-dei-ricordi-padrao",

  cover: {
    title: "Il Libro dei Ricordi",
    subtitle: "O Livro das Lembranças",
    dedication: "Sua história começa aqui",
  },

  chapters: [
    {
      id: "capitulo-1",
      title: "O começo",
      paragraphs: [
        "Aqui começa a sua história.",
        "Personalize este espaço com suas próprias palavras.",
      ],
      photos: [],
    },
    {
      id: "capitulo-2",
      title: "Momentos especiais",
      paragraphs: [
        "Um espaço dedicado aos momentos que marcaram sua história.",
      ],
      photos: [],
    },
    {
      id: "capitulo-3",
      title: "Memórias inesquecíveis",
      paragraphs: [
        "Eternize suas lembranças com fotografias e mensagens especiais.",
      ],
      photos: [],
    },
    {
      id: "capitulo-4",
      title: "Um novo capítulo",
      paragraphs: [
        "Compartilhe seus sonhos, sentimentos e expectativas para o futuro.",
      ],
      photos: [],
    },
    {
      id: "mensagem-final",
      title: "Mensagem especial",
      paragraphs: [
        "Reserve este espaço para sua mensagem final.",
      ],
      photos: [],
    },
  ],
};