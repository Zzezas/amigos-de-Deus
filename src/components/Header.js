export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <span className="font-semibold tracking-tight text-teal-dark">
          Amigos de Deus
        </span>
        <nav className="hidden gap-6 text-sm font-medium text-teal-dark sm:flex">
          <a href="#sobre" className="hover:text-coral">
            Sobre o álbum
          </a>
          <a href="#galeria" className="hover:text-coral">
            Galeria
          </a>
          <a href="#adquirir" className="hover:text-coral">
            Como adquirir
          </a>
        </nav>
        <a
          href="#adquirir"
          className="rounded-full bg-coral px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
        >
          Quero o meu
        </a>
      </div>
    </header>
  );
}
