import About from "@/components/About";
import Approach from "@/components/Approach";
import Board from "@/components/Board";
import Closing from "@/components/Closing";
import Companies from "@/components/Companies";
import Contact from "@/components/Contact";
import Download from "@/components/Download";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import News from "@/components/News";
import Offers from "@/components/Offers";
import Partner from "@/components/Partner";
import ScrollTop from "@/components/ScrollTop";

/* The sections of https://www.infinityarthvishva.com/, with About Us, Our Vision, Board Team Members from its
   other pages, in the order of the InvestFlow home page. */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Offers />
        <Approach />
        <Companies />
        <Partner />
        <Board />
        <News />
        <Contact />
        <Download />
      </main>
      <Closing />
      <ScrollTop />
    </>
  );
}
