import FileiraFigurinhas from "@/components/FileiraFigurinhas";

const coluna =
  "mx-auto w-[min(100vw_-_44px,780px)] sm:w-[clamp(300px,43vw,780px)]";
const paragrafo =
  "max-w-[36rem] text-[clamp(15px,1.1vw,17px)] leading-relaxed text-texto";

export default function ComoFunciona() {
  return (
    <>
      <section id="como-funciona" className={`${coluna} pt-14 sm:pt-20`}>
        <h2
          data-revelar
          className="font-display text-[clamp(26px,2.4vw,38px)] text-petroleo"
        >
          Como funciona
        </h2>
        <div className="mt-6 space-y-6">
          <p data-revelar className={paragrafo}>
            O álbum tem{" "}
            <strong className="font-semibold text-petroleo">
              57 figurinhas de santos
            </strong>
            . A cada domingo, durante a Santa Missa, a criança recebe a
            figurinha daquela data. O mesmo acontece nas solenidades de
            preceito.
          </p>
          <p data-revelar className={paragrafo}>
            Cada figurinha tem o seu espaço no álbum, marcado com a data
            correspondente, e um QR code para conhecer melhor a vida daquele
            santo.
          </p>
        </div>

        <blockquote
          data-revelar
          className="my-16 text-center font-display text-[clamp(24px,2.2vw,34px)] leading-snug text-balance text-manto sm:my-24"
        >
          Mais que completar um álbum,
          <br className="hidden sm:block" /> é caminhar com Jesus.
        </blockquote>

        <p data-revelar className={paragrafo}>
          Ao completar as 57 figurinhas, a criança terá concluído uma bonita
          jornada de fé, participando das missas dominicais ao longo do ano. E
          quem completar o álbum recebe um prêmio especial como reconhecimento
          pela dedicação e perseverança.
        </p>
      </section>

      <section
        id="figurinhas"
        aria-labelledby="titulo-figurinhas"
        className={`${coluna} pt-20 sm:pt-28`}
      >
        <h2
          id="titulo-figurinhas"
          data-revelar
          className="font-display text-[clamp(26px,2.4vw,38px)] text-petroleo"
        >
          Alguns amigos de Deus
        </h2>
        <p data-revelar className={`${paragrafo} mt-4`}>
          Conheça alguns dos santos que vão acompanhar a sua família ao longo do
          ano.
        </p>
        <div className="mt-8">
          <FileiraFigurinhas />
        </div>
      </section>
    </>
  );
}
