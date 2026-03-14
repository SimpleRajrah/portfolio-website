interface ResumeProps {
  title: string;
  description?: string;
  pdfLink: string; // path to resume PDF in public folder
}

export default function Resume({ title, description, pdfLink }: ResumeProps) {
  return (
    <section className="bg-white text-black w-full flex-1 py-20 px-6 md:px-16">
      <div className="max-w-3xl mx-auto text-center space-y-8">
        {/* Page Title */}
        <h1 className="text-4xl md:text-5xl font-serif font-light tracking-wide mb-6">
          {title}
        </h1>

        {/* Optional Description */}
        {description && (
          <p className="text-gray-800 leading-8 text-lg md:text-xl">
            {description}
          </p>
        )}

        {/* Download Resume Button */}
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