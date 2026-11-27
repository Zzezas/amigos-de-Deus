"use client";

import { useEffect } from "react";

const EASE = "cubic-bezier(.22,.8,.24,1)";

const SUBIR = [
  { opacity: 0, transform: "translateY(18px)", filter: "blur(6px)" },
  { opacity: 1, transform: "none", filter: "blur(0)" },
];

function animar(el) {
  const atraso = Number(el.dataset.atraso || 0);

  if (el.classList.contains("mascara")) {
    const span = el.firstElementChild;
    span.style.transform = "none";
    span.animate(
      [{ transform: "translateY(105%)" }, { transform: "translateY(0)" }],
      {
        duration: 1100,
        delay: atraso,
        easing: "cubic-bezier(.2,.75,.15,1)",
        fill: "backwards",
      },
    );
    return;
  }

  if (el.hasAttribute("data-assinatura")) {
    el.style.clipPath = "inset(0 0 0 0)";
    el.animate(
      [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
      {
        duration: 1400,
        delay: atraso,
        easing: "cubic-bezier(.6,.1,.3,1)",
        fill: "backwards",
      },
    );
    return;
  }

  el.style.opacity = "1";
  el.animate(SUBIR, {
    duration: 1000,
    delay: atraso,
    easing: EASE,
    fill: "backwards",
  });
}

// Anima, uma única vez, os elementos marcados com data-revelar, .mascara ou
// data-assinatura. Os que têm data-carga animam ao carregar a página; os
// demais, quando entram na tela. data-atraso define o atraso em ms.
export default function Revelar() {
  useEffect(() => {
    const raiz = document.documentElement;
    window.__revelarPronto = true;
    if (!raiz.classList.contains("anim")) return;

    let observador;
    try {
      const elementos = document.querySelectorAll(
        "[data-revelar], .mascara, [data-assinatura]",
      );

      observador = new IntersectionObserver(
        (entradas) => {
          for (const entrada of entradas) {
            if (!entrada.isIntersecting) continue;
            observador.unobserve(entrada.target);
            animar(entrada.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );

      for (const el of elementos) {
        if ("carga" in el.dataset) animar(el);
        else observador.observe(el);
      }
    } catch {
      raiz.classList.remove("anim");
    }

    return () => observador?.disconnect();
  }, []);

  return null;
}
