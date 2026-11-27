export default function Adquirir() {
  return (
    <section
      id="adquirir"
      className="relative mt-24 overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,#6dbcbc,var(--color-turquesa)_45%,var(--color-turquesa-escuro))] py-20 sm:mt-32 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 leques opacity-[0.12]"
      />
      <div
        data-revelar
        className="relative mx-auto grid w-[min(100vw_-_32px,980px)] gap-8 rounded-[28px] vidro p-5 sm:p-8 md:grid-cols-[1.1fr_1fr] md:items-center"
      >
        <div className="overflow-hidden rounded-2xl bg-petroleo/30 shadow-lg">
          <video
            className="aspect-video w-full object-cover"
            src="/videos/album-apresentacao.mp4"
            controls
            playsInline
            preload="metadata"
          >
            Seu navegador não suporta a reprodução deste vídeo.
          </video>
        </div>
        <div className="text-white">
          <h2 className="font-display text-[clamp(28px,2.6vw,40px)] [text-shadow:0_1px_2px_rgb(14_59_54/0.35)]">
            Como adquirir
          </h2>
          <p className="mt-4 leading-relaxed text-white/90">
            O álbum Amigos de Deus está disponível nas secretarias da Paróquia
            São João Batista (São João da Paraúna – GO) e da Paróquia Menino
            Jesus (Paraúna – GO). Fale com a gente para garantir o seu e saber
            sobre valores e formas de pagamento.
          </p>
          <p className="mt-3 text-sm text-white/85">
            Atendimento das 7h30 às 17h30
          </p>
          <a
            href="https://wa.me/55SEUNUMEROAQUI"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-11 items-center rounded-full bg-manto px-7 text-sm font-medium text-white shadow-md transition-colors duration-300 hover:bg-manto-escuro"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
