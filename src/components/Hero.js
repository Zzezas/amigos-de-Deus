import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-teal-dark text-cream">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-10 px-6 py-16 sm:flex-row sm:py-24">
        <div className="flex flex-1 flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <p className="text-sm font-semibold tracking-widest text-teal-light uppercase">
            Álbum de figurinhas
          </p>
          <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
            Amigos de Deus
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-cream/90">
            A cada domingo do ano, conheça um santo e cole a sua figurinha no
            álbum. Uma forma simples e bonita de aproximar toda a família da
            vida dos santos.
          </p>
          <a
            href="#adquirir"
            className="rounded-full bg-coral px-6 py-3 font-semibold text-white transition-colors hover:bg-teal-light hover:text-teal-dark"
          >
            Garanta o seu álbum
          </a>
        </div>
        <div className="flex flex-1 justify-center">
          <Image
            src="/images/album-capa.jpg"
            alt="Capa do álbum de figurinhas Amigos de Deus"
            width={420}
            height={594}
            priority
            className="w-56 rounded-lg shadow-2xl sm:w-72"
          />
        </div>
      </div>
    </section>
  );
}
