import type { RicordiExperience } from "@/types/il-libro-dei-ricordi";

export const modeloPadrao: RicordiExperience = {
  id: "il-libro-dei-ricordi-padrao",
  music: "/audio/demonstracoes/modelo-padrao/simplicity.mp3",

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
     photo: {
  src: "/images/demonstracoes/modelo-padrao/foto-teste.webp",
  alt: "Ilustração de uma paisagem do sul da França",
  caption: "Toda grande história começa com uma lembrança.",
},
    },
    {
      id: "capitulo-2",
      title: "Momentos especiais",
      paragraphs: [
        "Um espaço dedicado aos momentos que marcaram sua história.",
      ],
      photo: {
  src: "/images/demonstracoes/modelo-padrao/foto-teste-02.webp",
  alt: "Paisagem de Monument Valley",
  caption: "Cada caminho guarda uma história.",
},
    },
    {
      id: "capitulo-3",
      title: "Memórias inesquecíveis",
      paragraphs: [
        "Eternize suas lembranças com fotografias e mensagens especiais.",
      ],
     photo: {
  src: "/images/demonstracoes/modelo-padrao/foto-teste-03.webp",
  alt: "Paisagem de nuvens",
  caption: "Existem momentos que o tempo não apaga.",
},
    },
    {
      id: "capitulo-4",
      title: "Um novo capítulo",
      paragraphs: [
        "Compartilhe seus sonhos, sentimentos e expectativas para o futuro.",
      ],
      
    },
    {
      id: "mensagem-final",
      title: "Mensagem especial",
      paragraphs: [
        "Reserve este espaço para sua mensagem final.",
      ],
    
    },
    
  ],
};