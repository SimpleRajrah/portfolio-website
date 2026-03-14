"use client";

interface ProjectProps {
  contentHtml: string;
}

// Map project titles to images in public folder
const imageMap: Record<string, string[] | string> = {
  "CARE": ["/book1.jpeg"], // single image
  "Oxford South Asia Society": ["/book1.jpeg"], // single image
  "Oxford South Asian Forum Conferences": [
    "/book1.jpeg",
    "/book1.jpeg",
    "/book1.jpeg",
    "/book1.jpeg",
  ], // multiple posters
  "Public Feelings": [], // no image
};

// Map project titles to links
const linkMap: Record<string, { type: string; url: string }> = {
  "CARE": { type: "Instagram", url: "https://instagram.com" },
  "Oxford South Asia Society": { type: "Website", url: "https://oxfordsouthasiasociety.com" },
  "Oxford South Asian Forum Conferences": { type: "Posters", url: "#" },
  "Public Feelings": { type: "", url: "#" },
};

export default function ProjectsEngagements({ contentHtml }: { contentHtml: string }) {
  // Parse the HTML into projects
  const parser = new DOMParser();
  const doc = parser.parseFromString(contentHtml, "text/html");
  const headings = Array.from(doc.querySelectorAll("h1, h2, h3, h4, h5, h6"));

  const projects = headings.map((heading) => {
    const title = heading.textContent || "";
    let description = "";
    let next = heading.nextElementSibling;
    const descElems: string[] = [];
    while (next && !["H1", "H2", "H3"].includes(next.tagName)) {
      descElems.push(next.outerHTML);
      next = next.nextElementSibling;
    }
    description = descElems.join("");
    return { title, description };
  });

  return (
    <section className="bg-white text-black w-full py-20 px-6 md:px-16">
      <div className="max-w-5xl mx-auto space-y-16">
        <h1 className="text-4xl md:text-5xl font-serif font-light tracking-wide mb-10 text-center">
          Projects & Engagements
        </h1>

        {projects.map((project, idx) => {
          const images = imageMap[project.title] || [];
          const link = linkMap[project.title];

          // Forum Conference has grid for posters
          const isForum = project.title === "Oxford South Asian Forum Conferences";

          // Reverse flex for desktop for all projects with images
          const reverseFlex = images.length > 0 && project.title !== "Public Feelings";

          return (
            <div
              key={idx}
              className={`flex flex-col md:flex-row items-start md:items-start space-y-6 md:space-y-0 md:space-x-10 ${
                reverseFlex ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Images first on mobile */}
              {images.length > 0 && (
                <div
                  className={`w-full md:w-1/3 flex-shrink-0 ${
                    isForum ? "grid grid-cols-2 gap-4 md:gap-4 md:grid-cols-2" : ""
                  }`}
                >
                  {Array.isArray(images)
                    ? images.map((src, i) => (
                        <img
                          key={i}
                          src={src}
                          alt={`${project.title} ${i + 1}`}
                          className={`rounded-lg object-cover shadow-md ${
                            isForum ? "w-full h-40" : "w-full h-52"
                          }`}
                        />
                      ))
                    : (
                        <img
                          src={images as string}
                          alt={project.title}
                          className="rounded-lg object-cover w-full h-52 shadow-md"
                        />
                      )}
                </div>
              )}

              {/* Description */}
              <div className={`md:w-2/3 w-full`}>
                <h2 className="text-2xl md:text-3xl font-semibold mb-3">{project.title}</h2>
                <div
                  className="text-gray-800 leading-7 space-y-4"
                  dangerouslySetInnerHTML={{ __html: project.description }}
                />
                {link.type && (
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-blue-700 hover:text-blue-900 font-medium"
                  >
                    {link.type} Link
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}