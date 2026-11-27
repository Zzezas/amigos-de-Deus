"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FIGURINHAS, PAGINAS } from "@/data/album";

// Pares de páginas (esquerda, direita) do álbum aberto.
const PARES = [];
for (let i = 0; i < PAGINAS.length; i += 2) {
  PARES.push([PAGINAS[i], PAGINAS[i + 1]]);
}

const N = FIGURINHAS.length;
const PASSO = (Math.PI * 2) / N;
const GIRO_BASE = 0.12; // rad/s
const INTERVALO_FOLHEAR = 3600; // ms
const DURACAO_FOLHEAR = 1200; // ms

const limitar = (v, min, max) => Math.min(max, Math.max(min, v));
const easeOut = (p) => 1 - (1 - p) ** 3;

// Posição de uma figurinha no anel, em % da largura do palco (unidade cqw).
// p vai de 0 a 1 durante a entrada: o anel começa pequeno e achatado.
function posicao(angulo, p) {
  const escala = 0.42 + 0.58 * p;
  const achatar = 0.22 + 0.78 * p;
  const profundidade = Math.sin(angulo); // 1 = na frente, -1 = atrás
  const frente = (profundidade + 1) / 2;
  return {
    x: Math.cos(angulo) * 43 * escala,
    y: profundidade * 20 * escala * achatar + 7,
    s: 0.66 + 0.34 * frente,
    frente,
    tras: profundidade < 0,
  };
}

function estiloFigurinha(angulo, p, visibilidade = 1) {
  const { x, y, s, frente, tras } = posicao(angulo, p);
  return {
    transform: `translate3d(${x.toFixed(3)}cqw, ${y.toFixed(3)}cqw, 0) translate(-50%, -50%) scale(${s.toFixed(3)})`,
    opacity: (visibilidade * (0.6 + 0.4 * frente)).toFixed(3),
    zIndex: tras ? 1 + Math.round(frente * 10) : 30 + Math.round(frente * 10),
    tras,
  };
}

function Pagina({ pagina }) {
  return (
    <Image
      src={pagina.src}
      alt=""
      width={440}
      height={622}
      loading="eager"
      sizes="(max-width: 820px) 32vw, 230px"
      className="h-full w-full object-cover"
    />
  );
}

export default function AlbumOrbita() {
  const palcoRef = useRef(null);
  const figurinhasRef = useRef([]);
  const folhaRef = useRef(null);
  const ativoRef = useRef({ visivel: true, reduzido: false });
  const [par, setPar] = useState(0);
  const [virando, setVirando] = useState(false);

  // ---------- Órbita das figurinhas ----------
  useEffect(() => {
    const palco = palcoRef.current;
    const figs = figurinhasRef.current;
    const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
    ativoRef.current.reduzido = reduzido;

    const inicio = performance.now();
    const fimIntro = reduzido ? 0 : 1100 + 300 + N * 110 + 500;
    let angulo = -Math.PI / 2 + PASSO / 2;
    let velocidade = reduzido ? 0 : 2.6;
    let ultimo = inicio;
    let raf = 0;
    let rodando = false;
    let arrastando = false;
    let xAnterior = 0;
    let tAnterior = 0;
    let velArraste = 0;

    const desenhar = (agora) => {
      const t = agora - inicio;
      const p = reduzido ? 1 : easeOut(limitar(t / 1100, 0, 1));
      figs.forEach((el, i) => {
        if (!el) return;
        const atraso = 300 + i * 110;
        const vis = reduzido ? 1 : easeOut(limitar((t - atraso) / 500, 0, 1));
        const e = estiloFigurinha(angulo + i * PASSO, p, vis);
        el.style.transform = e.transform;
        el.style.opacity = e.opacity;
        el.style.zIndex = e.zIndex;
        el.dataset.tras = e.tras;
      });
    };

    const quadro = (agora) => {
      const dt = Math.min(0.05, (agora - ultimo) / 1000);
      ultimo = agora;
      if (!arrastando) {
        angulo += ((reduzido ? 0 : GIRO_BASE) + velocidade) * dt;
        velocidade *= Math.exp(-2.6 * dt);
      }
      desenhar(agora);
      const naIntro = agora - inicio < fimIntro;
      if (ativoRef.current.visivel || naIntro) {
        raf = requestAnimationFrame(quadro);
      } else {
        rodando = false;
      }
    };

    const iniciar = () => {
      if (rodando) return;
      rodando = true;
      ultimo = performance.now();
      raf = requestAnimationFrame(quadro);
    };

    // Rolagem da página empurra o giro
    let ultimoScroll = window.scrollY;
    const aoRolar = () => {
      const delta = window.scrollY - ultimoScroll;
      ultimoScroll = window.scrollY;
      if (reduzido) return;
      velocidade = limitar(velocidade + delta * 0.004, -5, 5);
    };

    // Arrastar com mouse ou dedo
    const aoPressionar = (ev) => {
      arrastando = true;
      palco.setPointerCapture(ev.pointerId);
      palco.dataset.arrastando = "true";
      xAnterior = ev.clientX;
      tAnterior = performance.now();
      velocidade = 0;
      velArraste = 0;
      iniciar();
    };
    const aoMover = (ev) => {
      if (!arrastando) return;
      const agora = performance.now();
      const dx = ev.clientX - xAnterior;
      const dAng = (dx * Math.PI * 2) / (palco.clientWidth * 1.2);
      angulo += dAng;
      const dt = Math.max(0.008, (agora - tAnterior) / 1000);
      velArraste = 0.6 * velArraste + 0.4 * (dAng / dt);
      xAnterior = ev.clientX;
      tAnterior = agora;
    };
    const aoSoltar = () => {
      if (!arrastando) return;
      arrastando = false;
      delete palco.dataset.arrastando;
      velocidade = limitar(velArraste, -5, 5);
    };

    // Pausa quando o palco sai da tela ou a aba fica escondida
    const observador = new IntersectionObserver(
      ([entrada]) => {
        ativoRef.current.visivel =
          entrada.isIntersecting && document.visibilityState === "visible";
        if (ativoRef.current.visivel) iniciar();
      },
      { rootMargin: "120px" },
    );
    observador.observe(palco);
    const aoMudarAba = () => {
      ativoRef.current.visivel = document.visibilityState === "visible";
      if (ativoRef.current.visivel) iniciar();
    };

    window.addEventListener("scroll", aoRolar, { passive: true });
    document.addEventListener("visibilitychange", aoMudarAba);
    palco.addEventListener("pointerdown", aoPressionar);
    palco.addEventListener("pointermove", aoMover);
    palco.addEventListener("pointerup", aoSoltar);
    palco.addEventListener("pointercancel", aoSoltar);
    iniciar();

    return () => {
      cancelAnimationFrame(raf);
      observador.disconnect();
      window.removeEventListener("scroll", aoRolar);
      document.removeEventListener("visibilitychange", aoMudarAba);
      palco.removeEventListener("pointerdown", aoPressionar);
      palco.removeEventListener("pointermove", aoMover);
      palco.removeEventListener("pointerup", aoSoltar);
      palco.removeEventListener("pointercancel", aoSoltar);
    };
  }, []);

  // ---------- Álbum folheando ----------
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (ativoRef.current.visivel) setVirando(true);
    }, INTERVALO_FOLHEAR);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!virando || !folhaRef.current) return;
    const animacao = folhaRef.current.animate(
      [{ transform: "rotateY(0deg)" }, { transform: "rotateY(-180deg)" }],
      {
        duration: DURACAO_FOLHEAR,
        easing: "cubic-bezier(.45,.05,.25,1)",
        fill: "forwards",
      },
    );
    animacao.onfinish = () => {
      setPar((atual) => (atual + 1) % PARES.length);
      setVirando(false);
    };
    return () => animacao.cancel();
  }, [virando]);

  const atual = PARES[par];
  const proximo = PARES[(par + 1) % PARES.length];

  return (
    <div
      ref={palcoRef}
      role="img"
      aria-label="O álbum Amigos de Deus aberto, folheando suas páginas, com figurinhas de santos girando em órbita ao redor: São João Batista, São Carlo Acutis, Santa Teresinha, São Francisco de Assis, Santa Dulce dos Pobres, São João Paulo II e outros. Arraste para girar."
      className="@container relative mx-auto aspect-square w-[min(100vw_-_24px,760px)] cursor-grab touch-pan-y select-none data-[arrastando=true]:cursor-grabbing sm:w-[clamp(300px,46vw,760px)]"
    >
      {/* Disco com a textura oficial e brilho dourado */}
      <div
        aria-hidden="true"
        className="absolute inset-[4%] overflow-hidden rounded-full textura shadow-[inset_0_2px_30px_rgb(255_255_255/0.25),0_30px_60px_-30px_rgb(14_59_54/0.5)]"
      >
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_45%,transparent_55%,rgb(14_59_54/0.28))]" />
        <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgb(240_210_140/0.55),transparent_68%)]" />
      </div>

      {/* Álbum aberto */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 z-20 w-[58cqw] -translate-x-1/2 -translate-y-[54%] [perspective:1800px]"
      >
        <div className="relative aspect-[880/622] [transform:rotateX(12deg)] [transform-style:preserve-3d]">
          <div className="absolute inset-0 translate-y-[6%] scale-x-[0.96] rounded-[50%] bg-petroleo/40 blur-xl" />
          {/* Página esquerda */}
          <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden rounded-l-[3px] shadow-[inset_-14px_0_18px_-12px_rgb(0_0_0/0.35)]">
            <Pagina pagina={atual[0]} />
          </div>
          {/* Página direita (por baixo da folha que vira) */}
          <div className="absolute inset-y-0 right-0 w-1/2 overflow-hidden rounded-r-[3px]">
            <Pagina pagina={virando ? proximo[1] : atual[1]} />
            <div className="pointer-events-none absolute inset-0 shadow-[inset_14px_0_18px_-12px_rgb(0_0_0/0.35)]" />
          </div>
          {/* Folha virando */}
          {virando && (
            <div
              ref={folhaRef}
              className="absolute inset-y-0 left-1/2 w-1/2 origin-left [transform-style:preserve-3d]"
            >
              <div className="absolute inset-0 overflow-hidden rounded-r-[3px] [backface-visibility:hidden]">
                <Pagina pagina={atual[1]} />
              </div>
              <div className="absolute inset-0 [transform:rotateY(180deg)] overflow-hidden rounded-l-[3px] [backface-visibility:hidden]">
                <Pagina pagina={proximo[0]} />
              </div>
            </div>
          )}
          {/* Lombada */}
          <div className="pointer-events-none absolute inset-y-0 left-1/2 w-[2%] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgb(0_0_0/0.25),transparent)]" />
        </div>
      </div>

      {/* Figurinhas em órbita */}
      {FIGURINHAS.map((fig, i) => {
        const inicial = estiloFigurinha(
          -Math.PI / 2 + PASSO / 2 + i * PASSO,
          1,
        );
        return (
          <div
            key={fig.slug}
            ref={(el) => {
              figurinhasRef.current[i] = el;
            }}
            aria-hidden="true"
            data-tras={inicial.tras}
            className="figurinha-orbita absolute top-1/2 left-1/2 w-[13.5cqw] will-change-transform"
            style={{
              transform: inicial.transform,
              zIndex: inicial.zIndex,
              "--opacidade": inicial.opacity,
            }}
          >
            <Image
              src={fig.src}
              alt=""
              width={400}
              height={640}
              sizes="(max-width: 820px) 14vw, 110px"
              draggable={false}
              className="rounded-[6%] shadow-[0_10px_24px_-8px_rgb(14_59_54/0.55)] ring-1 ring-white/40"
            />
          </div>
        );
      })}
    </div>
  );
}
