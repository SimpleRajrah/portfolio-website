export default function Teaching({ title, contentHtml }: any) {
  return (
    <section className="max-w-2xl mx-auto px-6 md:px-0 py-24">
      
      {/* Page Title */}
      <h1 className="text-3xl md:text-4xl font-semibold mb-12 text-left">
        {title}
      </h1>

      {/* Content */}
      <div
        className="
          prose
          prose-neutral
          max-w-none
          text-gray-800

          /* 👇 IMPORTANT PART */
          [&_h2]:text-2xl
          [&_h2]:font-semibold
          [&_h2]:mt-10
          [&_h2]:mb-6

          [&_ul]:mt-4
          [&_li]:text-lg
          [&_li]:leading-relaxed
          [&_li]:my-2
        "
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />
    </section>
  );
}