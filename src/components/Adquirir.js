import { INSTAGRAM, PAGAMENTOS, TELEFONES, VALORES } from "@/data/contatos";

const cartao = "vidro rounded-[24px] bg-petroleo/45 p-6 text-white sm:p-8";
const rotulo =
  "text-xs font-semibold tracking-[0.18em] text-white/80 uppercase";

export default function Adquirir() {
  return (
    <section
      id="adquirir"
      className="relative mt-24 overflow-hidden textura py-20 sm:mt-32 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,transparent_30%,rgb(14_59_54/0.35))]"
      />
      <div className="relative mx-auto w-[min(100vw_-_32px,980px)]">
        <div data-revelar className="text-center text-white">
          <h2 className="font-display text-[clamp(32px,3.2vw,48px)] [text-shadow:0_1px_3px_rgb(14_59_54/0.5)]">
            Garanta já o seu álbum!
          </h2>
          <p className="mx-auto mt-4 max-w-[38rem] leading-relaxed [text-shadow:0_1px_2px_rgb(14_59_54/0.6)]">
            Preparamos uma condição especial para incentivar ainda mais a
            participação das nossas crianças nessa caminhada de fé.
          </p>
        </div>

        {/* Valores */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {VALORES.map((v, i) => (
            <div
              key={v.rotulo}
              data-revelar
              data-atraso={i * 110}
              className={`${cartao} text-center`}
            >
              <p className={rotulo}>{v.rotulo}</p>
              <p className="mt-3 flex items-start justify-center font-semibold tracking-tight">
                <span className="mt-2 text-lg">R$</span>
                <span className="text-[clamp(64px,7vw,88px)] leading-none">
                  {v.preco}
                </span>
                <span className="mt-2 text-2xl">,00</span>
              </p>
              <p className="mx-auto mt-3 max-w-[22rem] text-sm leading-snug text-white/90">
                {v.descricao}
              </p>
            </div>
          ))}
        </div>
        <p
          data-revelar
          className="mx-auto mt-6 max-w-[40rem] text-center text-sm leading-relaxed text-white [text-shadow:0_1px_2px_rgb(14_59_54/0.6)]"
        >
          <strong>Atenção:</strong> os valores já incluem o álbum completo, com
          todas as 57 figurinhas. Você não precisa comprar pacotinhos
          separadamente! Independentemente da idade, todos podem fazer parte
          dessa experiência.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-[1.35fr_1fr]">
          {/* Contatos */}
          <div data-revelar className={cartao}>
            <h3 className="font-display text-[clamp(24px,2.2vw,32px)]">
              Fale conosco
            </h3>
            <ul className="mt-5 space-y-4">
              {TELEFONES.map((t) => (
                <li
                  key={t.digitos}
                  className="flex flex-col items-start gap-2 border-b border-white/15 pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <div>
                    <a
                      href={`tel:+${t.digitos}`}
                      className="text-xl font-semibold tracking-tight hover:underline"
                    >
                      {t.numero}
                    </a>
                    <p className="text-sm text-white/85">{t.responsavel}</p>
                  </div>
                  <a
                    href={`https://wa.me/${t.digitos}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Falar no WhatsApp com ${t.responsavel}`}
                    className="inline-flex h-9 items-center rounded-full bg-manto px-4 text-sm font-medium text-white shadow-md transition-colors duration-300 hover:bg-manto-escuro"
                  >
                    WhatsApp
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-1 text-sm text-white/90">
              <p>
                Ou procure as secretarias da Paróquia São João Batista (São João
                da Paraúna – GO) e da Paróquia Menino Jesus (Paraúna – GO).
              </p>
              <p>Atendimento das 7h30 às 17h30.</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm">
              {INSTAGRAM.map((perfil) => (
                <a
                  key={perfil}
                  href={`https://www.instagram.com/${perfil}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-white/50 underline-offset-2 hover:decoration-white"
                >
                  @{perfil}
                </a>
              ))}
            </div>
          </div>

          {/* Formas de pagamento */}
          <div data-revelar data-atraso="110" className={cartao}>
            <h3 className="font-display text-[clamp(24px,2.2vw,32px)]">
              Formas de pagamento
            </h3>
            <ul className="mt-5 space-y-3">
              {PAGAMENTOS.map((forma) => (
                <li key={forma} className="flex items-center gap-3 text-lg">
                  <span
                    aria-hidden="true"
                    className="flex size-7 items-center justify-center rounded-full bg-white/15 text-xs text-dourado"
                  >
                    ✦
                  </span>
                  {forma}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
