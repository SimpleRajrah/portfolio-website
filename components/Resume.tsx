interface ResumeProps {
  title: string;
  description?: string;
  pdfLink: string; // path to resume PDF in public folder
}

export default function Resume({ title, description, pdfLink }: ResumeProps) {
  return (
    <section className="bg-white text-black w-full px-6 md:px-12 pt-20 pb-8 min-h-[calc(100vh-64px)]">
      <div className="max-w-7xl md:max-w-5xl mx-auto text-left">
        <h1 className="text-xl md:text-5xl font-serif font-light tracking-wide mb-6">
          {title}
        </h1>

        {description && (
          <p className="text-gray-800 leading-8 text-lg md:text-xl">
            {description}
          </p>
        )}

        <a
          href={pdfLink}
          download
          className="inline-block mt-6 px-6 py-3 bg-gray-500 text-white font-medium rounded-md hover:bg-gray-600 transition-colors duration-300"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}