import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Research from "@/components/Research";
import { getMarkdownContent } from "@/lib/markdown";

export default async function ResearchPage() {
  const research = await getMarkdownContent("research.md");

  return (
    <main className="bg-white text-black">
      <Navbar />

      <Research
        title={research.metadata.title}
        content={research.contentHtml}
      />

      <Footer />
    </main>
  );
}