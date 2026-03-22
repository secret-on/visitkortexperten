import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/layout/Hero";
import { Products } from "@/components/layout/Products";
import { HowItWorks } from "@/components/layout/HowItWorks";
import { About } from "@/components/layout/About";
import { Contact } from "@/components/layout/Contact";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Products />
      <HowItWorks />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
