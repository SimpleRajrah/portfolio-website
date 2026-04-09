"use client";

export default function Teaching({ title, contentHtml }: any) {
  return (
    <section className="bg-white text-black w-full">

      {/* ================= BANNER ================= */}
      <div className="relative w-full h-[60vh] md:h-[70vh] bg-black flex items-center justify-center overflow-hidden">

        {/* Portrait-safe banner image */}
        <img
          src="/teaching-banner.jpeg"   // place image inside /public
          alt="Teaching"
          className="
            max-h-full
            max-w-full
            object-contain
          "
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/35" />

        {/* Title on banner */}
        <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
          <h1
            className="
              text-white
              text-4xl
              md:text-5xl
              lg:text-6xl
              font-light
              tracking-wide
            "
          >
            {title}
          </h1>
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="py-20 px-6 md:px-16">
        <div className="max-w-3xl mx-auto">

          <div
            className="
              research-content
              text-gray-800
              leading-8
              space-y-6
              text-left
              md:text-justify

              /* Headings */
              [&_h2]:text-2xl
              [&_h2]:font-light
              [&_h2]:tracking-wide
              [&_h2]:mt-12
              [&_h2]:mb-6

              /* Lists */
              [&_ul]:mt-4
              [&_ul]:space-y-2

              [&_li]:text-base
              [&_li]:leading-8
            "
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />

        </div>
      </div>

    </section>
  );
}