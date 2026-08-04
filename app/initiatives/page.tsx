import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectsEngagements from "@/components/ProjectsEngagements";
import { getMarkdownContent } from "@/lib/markdown";

export default async function ProjectsPage() {
  const markdownData = await getMarkdownContent("projects.md");

  // Split markdown by H1 headings
  const projectSections =
    markdownData.contentHtml
      .split(/<h1[^>]*>/)
      .filter(Boolean);

  const normalize = (str: string) =>
    str.toLowerCase().replace(/\./g, "").trim();

  const projects = projectSections.map((sectionHtml) => {
    // Extract title
    const matchTitle = sectionHtml.match(/^(.*?)<\/h1>/);
    const title = matchTitle ? matchTitle[1].trim() : "Untitled";

    // Remove title from content
    let description = sectionHtml.replace(/^(.*?)<\/h1>/, "").trim();

    // Convert "Link: URL URL" → clickable links
    description = description.replace(
      /Link:\s*((https?:\/\/[^\s]+)(\s+https?:\/\/[^\s]+)*)/g,
      (_, urls) => {
        return urls
          .split(/\s+/)
          .map(
            (url: string) =>
              `<a href="${url}" target="_blank" rel="noopener noreferrer" class="underline hover:text-black">${url}</a>`
          )
          .join("<br/>");
      }
    );

    let images: string[] = [];
    let link = { type: "", url: "#" };
    let isForum = false;

    const key = normalize(title);

    switch (key) {
      case "care":
        images = ["/care.jpeg"];
        link = {
          type: "Instagram",
          url: "https://www.instagram.com/care_educate/",
        };
        break;

      case "oxford south asian society":
        images = ["/oxford.jpeg"];
        link = {
          type: "Website",
          url: "https://www.instagram.com/oxfordsas/",
        };
        break;

      case "oxford south asian ambedkar forum":
        images = [
          "/oxford-asia.jpeg",
          "/south-asia.jpeg",
          
        ];
        link = { type: "Posters", url: "https://www.instagram.com/oxsaaf?igsh=YXZhNTN6cXV4c2F1" };
        isForum = true;
        break;

      case "public feelings magazine":
        images = ["/public-feeling.jpeg"];
        link = {
          type: "Magazine",
          url: "https://www.instagram.com/publicfeelingsmag",
        };
        break;
    }

    return { title, description, images, link, isForum };
  });

  return (
    <main className="bg-white text-black min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-grow">
        <ProjectsEngagements projects={projects} />
      </div>

     
    </main>
  );
}