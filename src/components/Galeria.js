import Image from "next/image";

const IMAGENS = [
  {
    src: "/images/album-capas.jpg",
    alt: "Capa e contracapa do álbum Amigos de Deus",
  },
  {
    src: "/images/album-paginas.jpg",
    alt: "Páginas internas do álbum com espaços para colar as figurinhas dos santos",
  },
  {
    src: "/images/album-paginas-detalhe.jpg",
    alt: "Detalhe das páginas do álbum com os espaços para figurinhas e QR codes",
  },
  {
    src: "/images/album-oracao.jpg",
    alt: "Página de oração do álbum Amigos de Deus",
  },
];

export default function Galeria() {
  return (
    <section id="galeria" className="bg-white py-16">
      <div className="mx-auto w-full max-w-5xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight text-teal-dark">
          Conheça o álbum
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {IMAGENS.map((imagem) => (
            <div
              key={imagem.src}
              className="overflow-hidden rounded-2xl shadow-sm ring-1 ring-black/5"
            >
              <Image
                src={imagem.src}
                alt={imagem.alt}
                width={900}
                height={636}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl shadow-sm ring-1 ring-black/5">
          <video
            className="w-full"
            src="/videos/album-apresentacao.mp4"
            controls
            playsInline
            preload="metadata"
          >
            Seu navegador não suporta a reprodução deste vídeo.
          </video>
        </div>
      </div>
    </section>
  );
}
