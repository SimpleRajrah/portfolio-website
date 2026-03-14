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
      {/* Desktop layout: text left, image right */}
      <div className="hidden md:flex md:items-start md:justify-center md:space-x-12">
        {/* Text */}
        <div className="md:flex-1 max-w-3xl text-gray-800 leading-8">
          <h1 className="text-5xl md:text-5xl font-serif font-light tracking-wide mb-8">
            {title}
          </h1>
          <div
            className="space-y-6 text-lg md:text-lg"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </div>

        {/* Image */}
        <div className="md:flex-shrink-0 md:w-72 md:h-96 relative shadow-lg rounded-lg overflow-hidden">
          <Image
            src={imageSrc}
            alt={title}
            fill
            sizes="25vw"
            className="object-cover rounded-lg"
          />
        </div>
      </div>

      {/* Mobile layout: image on top, text below */}
      <div className="md:hidden flex flex-col space-y-8">
        {/* Image */}
        <div className="w-64 h-80 relative mx-auto shadow-lg rounded-lg overflow-hidden">
          <Image
            src={imageSrc}
            alt={title}
            fill
            sizes="100vw"
            className="object-cover rounded-lg"
          />
        </div>

        {/* Text */}
        <div className="max-w-md text-gray-800 leading-7 mx-auto">
          <h1 className="text-4xl md:text-4xl font-serif font-light mb-4 text-center">
            {title}
          </h1>
          <div className="space-y-4 text-lg" dangerouslySetInnerHTML={{ __html: content }} />
        </div>
      </div>
    </section>
  );
}