"use client";

interface ProjectProps {
  title: string;
  description: string;
  images?: string[];
  link?: { type: string; url: string };
  isForum?: boolean;
}

interface Props {
  projects: ProjectProps[];
}

export default function ProjectsEngagements({ projects }: Props) {
  return (
    <section className="bg-white text-black w-full py-20 px-6 md:px-16">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Title */}
        <h1 className="text-4xl md:text-5xl font-serif font-light tracking-wide mb-10 text-center">
          Projects & Engagements
        </h1>

        {/* Projects */}
        {projects.map((project, idx) => {
          // Push images to the right for all projects with images
          const reverseFlex = project.images && project.images.length > 0;

          return (
            <div
              key={idx}
              className={`flex flex-col md:flex-row items-start md:items-start space-y-6 md:space-y-0 md:space-x-10 ${
                reverseFlex ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Images */}
              {project.images && project.images.length > 0 && (
                <div
                  className={`w-full md:w-1/3 flex-shrink-0 ${
                    project.isForum
                      ? "grid grid-cols-2 gap-4 md:grid-cols-2"
                      : ""
                  }`}
                >
                  {project.images.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`${project.title} ${i + 1}`}
                      className={`rounded-lg object-cover shadow-md ${
                        project.isForum ? "w-full h-40" : "w-full h-52"
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Description */}
              <div className="md:w-2/3 w-full">
                <h2 className="text-2xl md:text-3xl font-semibold mb-3">
                  {project.title}
                </h2>
                <div
                  className="text-gray-800 leading-7 space-y-4"
                  dangerouslySetInnerHTML={{ __html: project.description }}
                />
                {project.link && project.link.type && (
                  <a
                    href={project.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-gray-700 hover:text-gray-900 font-medium"
                  >
                    {project.link.type} Link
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