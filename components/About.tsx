"use client";

import Image from "next/image";

interface AboutProps {
  title: string;
  imageSrc: string;
  content: string;
}

export default function About({ title, imageSrc, content }: AboutProps) {
  return (
    <section className="bg-white text-black w-full py-20 px-6 md:px-16">

      {/* ===== Desktop Layout ===== */}
      <div className="hidden md:flex justify-center gap-16 items-start">

        {/* TEXT COLUMN (boxed academic style) */}
        <div className="w-full max-w-3xl">

          {/* Title — same as Research page */}
          <h1 className="text-4xl font-light tracking-wide mb-14">
            {title}
          </h1>

          {/* Content */}
          <div
            className="
              research-content
              text-gray-800
              leading-8
              space-y-6
              text-justify
            "
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </div>

        {/* IMAGE */}
        <div className="relative w-72 h-[420px] flex-shrink-0 shadow-md rounded-md overflow-hidden">
          <Image
            src={imageSrc}
            alt={title}
            fill
            priority
            sizes="300px"
            className="object-cover object-top rounded-md"
          />
        </div>
      </div>

      {/* ===== Mobile Layout ===== */}
      <div className="md:hidden flex flex-col items-center">

        {/* Image */}
        <div className="relative w-60 h-[360px] shadow-md rounded-md overflow-hidden mb-10">
          <Image
            src={imageSrc}
            alt={title}
            fill
            priority
            sizes="80vw"
            className="object-cover object-top rounded-md"
          />
        </div>

        {/* Text Column */}
        <div className="w-full max-w-3xl">

          <h1 className="text-4xl font-light tracking-wide mb-10">
            {title}
          </h1>

          <div
            className="
              research-content
              text-gray-800
              leading-8
              space-y-6
              text-justify
            "
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </div>
      </div>

    </section>
  );
}