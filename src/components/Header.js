import Image from "next/image";
import { PAROQUIAS } from "@/data/paroquias";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-50 px-3">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 rounded-full bg-papel/60 vidro py-1.5 pr-2 pl-4">
        <a
          href="#inicio"
          className="flex items-center gap-2.5"
          aria-label="Amigos de Deus, início"
        >
          <span className="flex items-center gap-0.5" aria-hidden="true">
            {PAROQUIAS.map((p) => (
              <Image
                key={p.logo}
                src={p.logo}
                alt=""
                width={p.largura}
                height={p.altura}
                preload
                sizes="32px"
                className="h-9 w-auto"
              />
            ))}
          </span>
          <span className="font-display text-lg tracking-wide text-petroleo">
            Amigos de Deus
          </span>
        </a>
        <nav className="hidden gap-6 text-sm text-petroleo md:flex">
          <a href="#como-funciona" className="hover:text-manto">
            Como funciona
          </a>
          <a href="#figurinhas" className="hover:text-manto">
            Figurinhas
          </a>
          <a href="#adquirir" className="hover:text-manto">
            Como adquirir
          </a>
        </nav>
        <a
          href="#adquirir"
          className="rounded-full bg-manto px-4 py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-manto-escuro"
        >
          Quero o meu
        </a>
      </div>
    </header>
  );
}
