import Header from "@/components/Header";
import Carta from "@/components/Carta";
import AlbumOrbita from "@/components/AlbumOrbita";
import ComoFunciona from "@/components/ComoFunciona";
import Adquirir from "@/components/Adquirir";
import Assinatura from "@/components/Assinatura";
import Footer from "@/components/Footer";
import Revelar from "@/components/Revelar";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Header />
      <main className="flex flex-1 flex-col">
        <Carta />
        <div className="mt-12 sm:mt-16">
          <AlbumOrbita />
        </div>
        <ComoFunciona />
        <Adquirir />
        <Assinatura />
      </main>
      <Footer />
      <Revelar />
    </div>
  );
}
