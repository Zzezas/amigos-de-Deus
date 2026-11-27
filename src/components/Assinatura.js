import Image from "next/image";
import { PAROQUIAS } from "@/data/paroquias";

export default function Assinatura() {
  return (
    <section className="mx-auto w-[min(100vw_-_44px,780px)] pt-20 pb-24 sm:w-[clamp(300px,43vw,780px)] sm:pt-28 sm:pb-36">
      <p
        data-revelar
        className="max-w-[34rem] text-[clamp(15px,1.1vw,17px)] leading-relaxed text-texto"
      >
        Obrigado por ler até aqui. Que os amigos de Deus sejam também amigos da
        sua família.
      </p>
      <div data-assinatura data-atraso="180" className="mt-8 -ml-1">
        <Image
          src="/images/assinatura-padre.webp"
          alt="Assinatura do Pe. Marcus Vinícius Alves Santiago"
          width={900}
          height={249}
          sizes="(max-width: 640px) 90vw, 420px"
          className="h-auto w-[min(100%,420px)]"
        />
      </div>
      <p
        data-revelar
        data-atraso="350"
        className="mt-5 text-sm leading-normal text-petroleo"
      >
        Pe. Marcus Vinícius Alves Santiago
        <br />
        <span className="text-texto">
          Pároco da Paróquia São João Batista e da Paróquia Menino Jesus
        </span>
      </p>

      <div
        data-revelar
        data-atraso="420"
        className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5"
      >
        {PAROQUIAS.map((p) => (
          <div key={p.logo} className="flex items-center gap-3">
            <Image
              src={p.logo}
              alt={`Brasão da ${p.nome}`}
              width={p.largura}
              height={p.altura}
              sizes="48px"
              className="h-16 w-auto"
            />
            <p className="text-sm leading-snug text-petroleo">
              {p.nome}
              <br />
              <span className="text-texto">{p.cidade}</span>
            </p>
          </div>
        ))}
      </div>

      <div
        data-revelar
        data-atraso="480"
        className="mt-10 flex flex-wrap gap-4"
      >
        <a
          href="#adquirir"
          className="inline-flex h-11 items-center rounded-full bg-manto px-7 text-sm font-medium text-white transition-colors duration-300 hover:bg-manto-escuro"
        >
          Quero o meu álbum
        </a>
        <a
          href="#como-funciona"
          className="inline-flex h-11 items-center rounded-full border border-petroleo/40 px-7 text-sm font-medium text-petroleo transition-colors duration-300 hover:border-petroleo hover:bg-petroleo/5"
        >
          Ver como funciona
        </a>
      </div>
    </section>
  );
}
