import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectsEngagements from "@/components/ProjectsEngagements";
import { getMarkdownContent } from "@/lib/markdown";

export default async function ProjectsPage() {
  // Fetch markdown
  const markdownData = await getMarkdownContent("projects.md");

  // Split contentHtml by top-level headings (H1)
  const projectSections = markdownData.contentHtml.split(/<h1.*?>/).filter(Boolean);

  const projects = projectSections.map((sectionHtml) => {
    // Extract title from <h1> tag
    const matchTitle = sectionHtml.match(/^(.*?)<\/h1>/);
    const title = matchTitle ? matchTitle[1].trim() : "Untitled";

    // Remove the title from description
    const description = sectionHtml.replace(/^(.*?)<\/h1>/, "").trim();

    // Assign images and links
    let images: string[] = [];
    let link = { type: "", url: "#" };
    let isForum = false;

    switch (title) {
      case "CARE":
        images = ["/book1.jpeg"];
        link = { type: "Instagram", url: "https://instagram.com" };
        break;
      case "Oxford South Asia Society":
        images = ["/book1.jpeg"];
        link = { type: "Website", url: "https://oxfordsouthasiasociety.com" };
        break;
      case "Oxford South Asian Forum Conferences":
        images = ["/book1.jpeg","/book1.jpeg","/book1.jpeg","/book1.jpeg"];
        link = { type: "Posters", url: "#" };
        isForum = true;
        break;
      case "Public Feelings":
        images = [];
        link = { type: "", url: "#" };
        break;
    }

    return { title, description, images, link, isForum };
  });

  return (
    <main className="bg-white text-black">
      <Navbar />
      <ProjectsEngagements projects={projects} />
      <Footer />
    </main>
  );
}