// app/page.tsx
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { getMarkdownContent } from "@/lib/markdown";

export default async function Home() {
  const home = await getMarkdownContent("home.md");

  return (
    <main className="bg-white text-black">
      <Navbar />

      <Hero
        heroTitle={home.metadata.hero_title}
        heroSubtitle={home.metadata.hero_subtitle}
        heroCta={home.metadata.hero_cta}
      />

      <Footer />
    </main>
  );
}