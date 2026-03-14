import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Teaching from "@/components/Teaching";
import { getMarkdownContent } from "@/lib/markdown";

export default async function TeachingPage() {
  const teaching = await getMarkdownContent("teaching.md");

  return (
    <main className="bg-white text-black min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-grow">
        <Teaching
          title={teaching.metadata.title}
          contentHtml={teaching.contentHtml}
        />
      </div>

      <Footer />
    </main>
  );
}