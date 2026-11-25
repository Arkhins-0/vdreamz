import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Occasions from "@/components/Occasions";
import Hall from "@/components/Hall";
import Kitchen from "@/components/Kitchen";
import Menu from "@/components/Menu";
import Steps from "@/components/Steps";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Occasions />
        <Hall />
        <Kitchen />
        <Menu />
        <Steps />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
