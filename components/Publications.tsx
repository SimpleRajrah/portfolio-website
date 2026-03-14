import { getMarkdownContent } from "@/lib/markdown";

export default async function Publications() {
  const publications = await getMarkdownContent("publications.md");

  return (
    <section className="py-24 px-6 md:px-16">
      <div className="max-w-3xl mx-auto">

        {/* Title */}
        <h1 className="text-4xl font-light mb-14 text-left">
          {publications.metadata.title}
        </h1>

        {/* Markdown Content */}
        <div
          className="research-content text-gray-800 leading-8"
          dangerouslySetInnerHTML={{
            __html: publications.contentHtml,
          }}
        />

      </div>
    </section>
  );
}