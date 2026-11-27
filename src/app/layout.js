import { Geist, Poiret_One } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const poiretOne = Poiret_One({
  variable: "--font-poiret-one",
  subsets: ["latin"],
  weight: "400",
});

export const metadata = {
  title: "Amigos de Deus | Álbum de Figurinhas",
  description:
    "Álbum de figurinhas Amigos de Deus, da Paróquia São João Batista (São João da Paraúna – GO) e da Paróquia Menino Jesus (Paraúna – GO): conheça um santo a cada domingo do ano e monte sua coleção em família.",
};

export const viewport = {
  themeColor: "#f5efe3",
};

// Liga as animações de entrada só quando o navegador dá suporte e a pessoa
// não pediu movimento reduzido. Sem JS (ou se algo falhar), tudo fica visível.
const scriptAnimacao = `(function(){try{var d=document.documentElement;if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver"in window&&Element.prototype.animate){d.classList.add("anim");setTimeout(function(){if(!window.__revelarPronto)d.classList.remove("anim")},4000)}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      className={`${geist.variable} ${poiretOne.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptAnimacao }} />
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
