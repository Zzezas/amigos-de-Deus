export default function Adquirir() {
  return (
    <section id="adquirir" className="bg-teal-dark py-16 text-cream">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight">Como adquirir</h2>
        <p className="max-w-xl text-cream/90">
          O álbum Amigos de Deus está disponível na [nome da paróquia /
          comunidade]. Fale com a gente para garantir o seu e saber sobre
          valores e formas de pagamento.
        </p>
        <a
          href="https://wa.me/55SEUNUMEROAQUI"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-coral px-6 py-3 font-semibold text-white transition-colors hover:bg-teal-light hover:text-teal-dark"
        >
          Falar no WhatsApp
        </a>
        <p className="text-sm text-cream/70">
          [Endereço / horários de atendimento a definir]
        </p>
      </div>
    </section>
  );
}
