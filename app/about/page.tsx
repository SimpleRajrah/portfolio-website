// app/about/page.tsx
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import About from "@/components/About";
import { getMarkdownContent } from "@/lib/markdown";

export default async function AboutPage() {
  const about = await getMarkdownContent("about.md");

  return (
    <main className="bg-white text-black">
      <Navbar />

      {/* About Section with image */}
      <About
        title={about.metadata.title}
        imageSrc="/book1.jpeg" // Add your sister's photo here
        content={about.contentHtml}
      />

      <Footer />
    </main>
  );
}