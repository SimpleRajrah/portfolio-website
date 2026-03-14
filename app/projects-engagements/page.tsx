import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectsEngagements from "@/components/ProjectsEngagements";
import { getMarkdownContent } from "@/lib/markdown";

export default async function ProjectsEngagementsPage() {
  const projects = await getMarkdownContent("projects-engagements.md");

  return (
    <main className="bg-white text-black">
      <Navbar />

      <ProjectsEngagements contentHtml={projects.contentHtml} />

      <Footer />
    </main>
  );
}