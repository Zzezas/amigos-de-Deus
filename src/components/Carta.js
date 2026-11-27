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
        aria-label="Querida família, um santo a cada domingo"
        className="mt-5 font-display text-[clamp(32px,3.4vw,54px)] leading-[1.08] tracking-tight text-petroleo"
      >
        <span
          className="mascara"
          data-carga
          data-atraso="120"
          aria-hidden="true"
        >
          <span>Querida família,</span>
        </span>
        <span
          className="mascara"
          data-carga
          data-atraso="230"
          aria-hidden="true"
        >
          <span>um santo a cada domingo</span>
        </span>
      </h1>
      <p
        data-revelar
        data-carga
        data-atraso="420"
        className="mt-7 max-w-[34rem] text-[clamp(15px,1.1vw,17px)] leading-relaxed text-texto"
      >
        Preparamos com carinho o álbum{" "}
        <strong className="font-semibold text-petroleo">Amigos de Deus</strong>{" "}
        para que crianças e famílias conheçam, domingo após domingo, a vida de
        homens e mulheres que seguiram Jesus de perto. São santos de todas as
        idades e de todos os tempos: crianças, jovens, mães, pais, padres e
        religiosos.
      </p>
    </section>
  );
}
