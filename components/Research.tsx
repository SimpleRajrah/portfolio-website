// components/Research.tsx

interface ResearchProps {
  title: string;
  content: string;
}

export default function Research({ title, content }: ResearchProps) {
  return (
    <section className="bg-white text-black w-full py-20 px-6 md:px-16">
      {/* Centered narrow academic column */}
      <div className="max-w-3xl mx-auto">
        {/* Page Title */}
        <h1 className="text-4xl font-light tracking-wide mb-14">
          {title}
        </h1>

        {/* Markdown Content */}
        <div
          className="
            research-content
            text-gray-800
            leading-8
            space-y-6
          "
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </section>
  );
}