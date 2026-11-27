"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FIGURINHAS } from "@/data/album";

const INTERVALO = 2400; // ms
const DURACAO = 900; // ms

// Fileira de figurinhas que avança sozinha, uma por vez, sem fim.
export default function FileiraFigurinhas() {
  const trilhoRef = useRef(null);
  const animacaoRef = useRef(null);
  const [deslocamento, setDeslocamento] = useState(0);
  const [reduzido, setReduzido] = useState(false);

  const ordem = FIGURINHAS.map(
    (_, i) => FIGURINHAS[(i + deslocamento) % FIGURINHAS.length],
  );

  // Depois de reordenar, remove o deslocamento da animação no mesmo quadro.
  useLayoutEffect(() => {
    animacaoRef.current?.cancel();
    animacaoRef.current = null;
  }, [deslocamento]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- preferência do sistema só existe no navegador
      setReduzido(true);
      return;
    }
    const trilho = trilhoRef.current;
    let visivel = false;
    const observador = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
    });
    observador.observe(trilho);

    const id = setInterval(() => {
      if (!visivel || document.hidden || animacaoRef.current) return;
      const primeiro = trilho.firstElementChild;
      const passo =
        primeiro.getBoundingClientRect().width +
        parseFloat(getComputedStyle(trilho).columnGap || "0");
      const animacao = trilho.animate(
        [
          { transform: "translateX(0)" },
          { transform: `translateX(${-passo}px)` },
        ],
        {
          duration: DURACAO,
          easing: "cubic-bezier(.65,0,.35,1)",
          fill: "forwards",
        },
      );
      animacaoRef.current = animacao;
      animacao.onfinish = () =>
        setDeslocamento((d) => (d + 1) % FIGURINHAS.length);
    }, INTERVALO);

    return () => {
      clearInterval(id);
      observador.disconnect();
      animacaoRef.current?.cancel();
    };
  }, []);

  return (
    <div
      className={`-mr-[calc((100vw-100%)/2)] ${reduzido ? "overflow-x-auto" : "overflow-hidden"}`}
    >
      <ul ref={trilhoRef} className="flex gap-3 py-4 sm:gap-4">
        {ordem.map((fig, i) => (
          <li
            key={fig.slug}
            data-revelar
            data-atraso={Math.min(i, 4) * 110}
            className="w-[44vw] shrink-0 sm:w-[clamp(170px,15vw,240px)]"
          >
            <figure>
              <Image
                src={fig.src}
                alt={`Figurinha de ${fig.nome}`}
                width={400}
                height={640}
                sizes="(max-width: 640px) 44vw, 240px"
                className="rounded-[6%] shadow-[0_14px_30px_-14px_rgb(14_59_54/0.6)]"
              />
              <figcaption className="mt-3 text-sm text-texto">
                <span className="mr-1.5 text-dourado-escuro" aria-hidden="true">
                  ✦
                </span>
                {fig.nome}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
