
import Header from "./components/Header";
import Hero from "./components/Hero";
import Sobre from "./components/Sobre";
import Servicos from "./components/Servicos";
import ProjetosRecentes from "./components/Projetos";
import PorQueEscolher from "./components/PorQueEscolher";
import Depoimentos from "./components/Depoimentos";
import CTAFinal from "./components/CTAFinal";
import Footer from "./components/Footer";

export default function Home(){
    return(
        <>
        <Header/>
        <Hero />
        <Sobre />
        <Servicos />
        <ProjetosRecentes />
        <PorQueEscolher/>
        <Depoimentos />
        <CTAFinal />
        <Footer />
        </>
    )
}