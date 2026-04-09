"use client";

type Project = {
  title: string;
  description: string;
  images: string[];
  link: {
    type: string;
    url: string;
  };
  isForum?: boolean;
};

export default function ProjectsEngagements({
  projects,
}: {
  projects: Project[];
}) {
  return (
    <section className="bg-white text-black">

      {/* ================= BANNER ================= */}
      <div className="relative w-full h-[45vh] md:h-[55vh] overflow-hidden">

        {/* IMAGE */}
        <img
          src="/initiative-banner.png"
          alt="Projects and Engagements"
          className="
            w-full
            h-full
            object-cover
            object-top
          "
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/35" />

        {/* Heading */}
        <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
          <h1 className="
            text-white
            text-4xl
            md:text-5xl
            lg:text-6xl
            font-light
            tracking-wide
          ">
            Initiatives
          </h1>
        </div>
      </div>

      {/* ================= PROJECT SECTIONS ================= */}
      <div className="max-w-6xl mx-auto px-6 py-20 space-y-28">
        {projects.map((project, index) => {
          const hasMultipleImages = project.images.length > 1;

          return (
            <article key={index} className="space-y-10">

              <h2 className="text-3xl font-light tracking-wide">
                {project.title}
              </h2>

              <div className="grid md:grid-cols-2 gap-14 items-start">

                {/* IMAGE */}
                {project.images.length > 0 && (
                  <div className="order-1 md:order-2">

                    {hasMultipleImages ? (
                      <div className="grid grid-cols-2 gap-4">
                        {project.images.map((img, i) => (
                          <div
                            key={i}
                            className="w-full h-44 bg-gray-50 rounded-md flex items-center justify-center overflow-hidden"
                          >
                            <img
                              src={img}
                              alt={project.title}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="w-full h-[420px] bg-gray-50 rounded-md flex items-center justify-center overflow-hidden">
                        <img
                          src={project.images[0]}
                          alt={project.title}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* TEXT */}
                <div
                  className="
                    order-2 md:order-1
                    max-w-2xl
                    text-gray-800
                    leading-8
                    space-y-6
                    text-left
                    md:text-justify
                  "
                  dangerouslySetInnerHTML={{
                    __html: project.description,
                  }}
                />
              </div>

              {/* LINK */}
              {project.link.type && (
                <a
                  href={project.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-block
                    text-sm
                    tracking-wide
                    border-b border-black
                    pb-1
                    hover:opacity-60
                    transition
                  "
                >
                  View {project.link.type} →
                </a>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}