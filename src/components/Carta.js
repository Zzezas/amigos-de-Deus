export default function Carta() {
  return (
    <section
      id="inicio"
      className="mx-auto w-[min(100vw_-_44px,780px)] pt-32 sm:w-[clamp(300px,43vw,780px)] sm:pt-40"
    >
      <p
        data-revelar
        data-carga
        className="text-xs font-medium tracking-[0.2em] text-dourado-escuro uppercase"
      >
        Álbum de figurinhas · 2027
      </p>
      <h1
        aria-label="Um santo a cada missa de preceito"
        className="mt-5 font-display text-[clamp(32px,3.4vw,54px)] leading-[1.08] tracking-tight text-petroleo"
      >
        <span
          className="mascara"
          data-carga
          data-atraso="120"
          aria-hidden="true"
        >
          <span>Um santo a cada</span>
        </span>
        <span
          className="mascara"
          data-carga
          data-atraso="230"
          aria-hidden="true"
        >
          <span>missa de preceito</span>
        </span>
      </h1>
      <p
        data-revelar
        data-carga
        data-atraso="420"
        className="mt-7 max-w-[34rem] text-[clamp(15px,1.1vw,17px)] leading-relaxed text-texto"
      >
        O{" "}
        <strong className="font-semibold text-petroleo">Amigos de Deus</strong>{" "}
        nasceu com um propósito especial: incentivar crianças, jovens e adultos
        a participarem da Santa Missa e, por meio dela, conhecerem cada vez mais
        a fé e a história da Igreja Católica.
      </p>
    </section>
  );
}
