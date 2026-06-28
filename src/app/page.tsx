import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { About } from "@/features/about/components/about";
import { Contact } from "@/features/contact/components/contact";
import { FeaturedCaseStudy } from "@/features/featured/components/featured-case-study";
import { Hero } from "@/features/hero/components/hero";
import { Recognition } from "@/features/recognition/components/recognition";
import { SelectedWork } from "@/features/work/components/selected-work";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Recognition />
        <About />
        <FeaturedCaseStudy />
        <SelectedWork />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
