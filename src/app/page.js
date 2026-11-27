import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Sobre from "@/components/Sobre";
import Galeria from "@/components/Galeria";
import Adquirir from "@/components/Adquirir";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-cream">
      <Header />
      <main className="flex flex-1 flex-col">
        <Hero />
        <Sobre />
        <Galeria />
        <Adquirir />
      </main>
      <Footer />
    </div>
  );
}
