export interface ProdutoPersonalizavel {
  slug: string;
  title: string;
  subtitle: string;
  price: number;
  image: string;
  allowsPhotos: boolean;
  allowsMusic: boolean;
}

export const produtosPersonalizaveis: ProdutoPersonalizavel[] = [
  {
    slug: "il-libro-dei-ricordi",
    title: "Il Libro dei Ricordi",
    subtitle: "O Livro das Lembranças",
    price: 39.90,
    image: "/images/catalogo/il-libro-dei-ricordi.webp",
    allowsPhotos: true,
    allowsMusic: true,
  },
  {
    slug: "lettere-dal-cuore",
    title: "Lettere dal Cuore",
    subtitle: "Cartas do Coração",
    price: 19.90,
    image: "/images/catalogo/lettere-dal-cuore.webp",
    allowsPhotos: false,
    allowsMusic: false,
  },
];

export function getProdutoBySlug(
  slug: string
): ProdutoPersonalizavel | undefined {
  return produtosPersonalizaveis.find(
    (produto) => produto.slug === slug
  );
}