import FileiraFigurinhas from "@/components/FileiraFigurinhas";

const coluna =
  "mx-auto w-[min(100vw_-_44px,780px)] sm:w-[clamp(300px,43vw,780px)]";
const paragrafo =
  "max-w-[36rem] text-[clamp(15px,1.1vw,17px)] leading-relaxed text-texto";
const titulo = "font-display text-[clamp(26px,2.4vw,38px)] text-petroleo";
const subtitulo = "font-semibold text-petroleo";

export default function ComoFunciona() {
  return (
    <>
      <section id="como-funciona" className={`${coluna} pt-14 sm:pt-20`}>
        <h2 data-revelar className={titulo}>
          Como funciona
        </h2>
        <div className="mt-6 space-y-6">
          <p data-revelar className={paragrafo}>
            Durante o ano de 2027, a cada participação nas missas de domingo e
            nas solenidades de preceito, você recebe uma figurinha especial de
            um santo para completar o seu álbum. Ao todo, são{" "}
            <strong className={subtitulo}>57 figurinhas</strong>, cada uma
            apresentando um santo diferente, com histórias de fé, amor e
            dedicação a Deus.
          </p>
          <div data-revelar className={paragrafo}>
            <h3 className={subtitulo}>Onde colar as figurinhas?</h3>
            <p className="mt-1">
              Cada figurinha tem o seu espaço próprio no álbum, identificado com
              a data correspondente. Basta localizar o espaço indicado e colar a
              figurinha no lugar certo.
            </p>
          </div>
          <div data-revelar className={paragrafo}>
            <h3 className={subtitulo}>Atenção às datas!</h3>
            <p className="mt-1">
              As figurinhas são exclusivas de cada data e não podem ser
              transferidas, trocadas ou retiradas em outro domingo ou
              solenidade. Por isso, participe das celebrações e não deixe de
              garantir a sua!
            </p>
          </div>
          <div data-revelar className={paragrafo}>
            <h3 className={subtitulo}>Conheça cada santo pelo QR code</h3>
            <p className="mt-1">
              Logo abaixo do espaço de cada figurinha há um QR code. Basta
              apontar a câmera do celular para acessar um material especial
              sobre a história e a vida daquele santo. Assim, cada figurinha é
              também uma oportunidade de aprender e se aproximar ainda mais dos
              amigos de Deus.
            </p>
          </div>
        </div>

        <blockquote
          data-revelar
          className="my-16 text-center font-display text-[clamp(24px,2.2vw,34px)] leading-snug text-balance text-manto sm:my-24"
        >
          Mais que completar um álbum,
          <br className="hidden sm:block" /> é caminhar com Jesus.
        </blockquote>

        <div data-revelar className={paragrafo}>
          <h3 className={subtitulo}>E quando completar o álbum?</h3>
          <p className="mt-1">
            Ao completar as 57 figurinhas, você terá concluído uma bonita
            jornada de fé, marcada pela participação nas missas dominicais e nas
            solenidades de preceito ao longo do ano. E tem uma recompensa
            esperando: todo catequizando que completar o álbum, cumprindo a
            proposta de participação nas celebrações, recebe um prêmio especial,
            um lindo{" "}
            <strong className={subtitulo}>
              pôster de Nossa Senhora de Guadalupe
            </strong>
            , como reconhecimento pela dedicação e perseverança.
          </p>
        </div>

        <div
          data-revelar
          className="mt-14 overflow-hidden rounded-2xl bg-petroleo shadow-[0_20px_40px_-20px_rgb(14_59_54/0.6)]"
        >
          <video
            className="aspect-video w-full object-cover"
            src="/videos/album-apresentacao.mp4"
            controls
            playsInline
            preload="metadata"
            aria-label="Vídeo de apresentação do álbum Amigos de Deus"
          >
            Seu navegador não suporta a reprodução deste vídeo.
          </video>
        </div>
      </section>

      <section
        id="figurinhas"
        aria-labelledby="titulo-figurinhas"
        className={`${coluna} pt-20 sm:pt-28`}
      >
        <h2 id="titulo-figurinhas" data-revelar className={titulo}>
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

      <section
        id="quem-pode"
        aria-labelledby="titulo-quem-pode"
        className={`${coluna} pt-20 sm:pt-28`}
      >
        <h2 id="titulo-quem-pode" data-revelar className={titulo}>
          O projeto é para todos!
        </h2>
        <ul
          data-revelar
          className={`${paragrafo} mt-6 list-none space-y-3 [&>li]:relative [&>li]:pl-6`}
        >
          <li>
            <span
              aria-hidden="true"
              className="absolute left-0 text-dourado-escuro"
            >
              ✦
            </span>
            Todos os catequizandos da Paróquia São João Batista e da Paróquia
            Menino Jesus.
          </li>
          <li>
            <span
              aria-hidden="true"
              className="absolute left-0 text-dourado-escuro"
            >
              ✦
            </span>
            Todos os paroquianos, de qualquer idade, que desejam participar
            dessa experiência.
          </li>
          <li>
            <span
              aria-hidden="true"
              className="absolute left-0 text-dourado-escuro"
            >
              ✦
            </span>
            Pessoas de cidades e paróquias vizinhas também podem fazer a sua
            encomenda!
          </li>
        </ul>
        <p data-revelar className={`${paragrafo} mt-6 text-sm`}>
          Neste primeiro momento, as encomendas estão disponíveis para a nossa
          comunidade paroquial e região, incluindo paróquias e cidades vizinhas.{" "}
          <strong className={subtitulo}>
            Ainda não fazemos envios para todo o Brasil.
          </strong>
        </p>
      </section>
    </>
  );
}
