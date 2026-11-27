// Figurinhas exibidas no site (12 das 57 do álbum).
export const FIGURINHAS = [
  { slug: "sao-joao-batista", nome: "São João Batista" },
  { slug: "sao-carlo-acutis", nome: "São Carlo Acutis" },
  { slug: "santa-teresinha", nome: "Santa Teresinha do Menino Jesus" },
  { slug: "sao-francisco-de-assis", nome: "São Francisco de Assis" },
  { slug: "santa-dulce-dos-pobres", nome: "Santa Dulce dos Pobres" },
  { slug: "sao-joao-paulo-ii", nome: "São João Paulo II" },
  { slug: "sao-pio-de-pietrelcina", nome: "São Pio de Pietrelcina" },
  { slug: "santa-teresa-de-calcuta", nome: "Santa Teresa de Calcutá" },
  { slug: "sao-jose", nome: "São José" },
  { slug: "santa-rita-de-cassia", nome: "Santa Rita de Cássia" },
  { slug: "santa-joana-darc", nome: "Santa Joana d'Arc" },
  { slug: "sao-pier-giorgio-frassati", nome: "São Pier Giorgio Frassati" },
].map((f) => ({ ...f, src: `/images/figurinhas/${f.slug}.webp` }));

// Páginas do álbum, em pares (esquerda, direita), usadas no efeito de folhear.
export const PAGINAS = [
  { src: "/images/album/capa.webp", alt: "Capa do álbum Amigos de Deus" },
  {
    src: "/images/album/apresentacao.webp",
    alt: "Carta de apresentação do álbum aos catequizandos",
  },
  {
    src: "/images/album/pagina-01.webp",
    alt: "Página do álbum com espaços para colar as figurinhas",
  },
  {
    src: "/images/album/pagina-02.webp",
    alt: "Página do álbum com espaços para colar as figurinhas",
  },
  {
    src: "/images/album/pagina-03.webp",
    alt: "Página do álbum com espaços para colar as figurinhas",
  },
  {
    src: "/images/album/pagina-04.webp",
    alt: "Página do álbum com espaços para colar as figurinhas",
  },
  {
    src: "/images/album/como-completar.webp",
    alt: "Página com as orientações para completar a coleção",
  },
  {
    src: "/images/album/oracao.webp",
    alt: "Página com a oração ao Santo Anjo",
  },
];
