const PASSOS = [
  {
    titulo: "Receba o álbum",
    texto: "Adquira o álbum Amigos de Deus e comece sua jornada de fé.",
  },
  {
    titulo: "Cole uma figurinha por domingo",
    texto:
      "A cada domingo, um novo santo ganha espaço no álbum, seguindo o calendário do ano.",
  },
  {
    titulo: "Conheça a história do santo",
    texto:
      "Cada figurinha traz um QR code para você conhecer um pouco mais sobre a vida daquele santo.",
  },
];

export default function Sobre() {
  return (
    <section id="sobre" className="mx-auto w-full max-w-5xl px-6 py-16">
      <h2 className="text-center text-3xl font-bold tracking-tight text-teal-dark">
        Como funciona o álbum
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-teal-dark/80">
        O álbum Amigos de Deus foi feito para aproximar crianças e famílias da
        vida dos santos, um domingo de cada vez.
      </p>
      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {PASSOS.map((passo, indice) => (
          <div
            key={passo.titulo}
            className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-coral font-semibold text-white">
              {indice + 1}
            </span>
            <h3 className="mt-4 font-semibold text-teal-dark">
              {passo.titulo}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-teal-dark/80">
              {passo.texto}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
