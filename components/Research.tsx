// components/Research.tsx

interface ResearchProps {
  title: string;
  content: string;
}

export default function Research({ title, content }: ResearchProps) {
  return (
    <section className="bg-white text-black w-full">

      {/* Banner Section */}
      <div
        className="
          relative
          w-full
          h-[45vh]
          md:h-[55vh]
          bg-top
          bg-no-repeat
          bg-cover
        "
        style={{ backgroundImage: `url('/research.jpeg')` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/35" />

        {/* Title */}
        <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
          <h1
            className="
              text-white
              text-4xl
              md:text-5xl
              lg:text-6xl
              font-serif
              font-light
              tracking-wide
            "
          >
            {title}
          </h1>
        </div>
      </div>

      {/* Content Section */}
      <div className="py-20 px-6 md:px-16">
        <div className="max-w-3xl mx-auto">
          <div
            className="
              research-content
              text-gray-800
              text-base md:text-lg
              leading-relaxed
              space-y-6
              text-left md:text-justify
            "
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </div>
      </div>

    </section>
  );
}