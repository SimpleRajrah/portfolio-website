"use client";

import Link from "next/link";

interface ImageOverlayProps {
  imageSrc: string;
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string; // link to navigate
  className?: string; // optional extra styling
}

export default function ImageOverlay({
  imageSrc,
  title,
  subtitle,
  ctaText,
  ctaLink,
  className = "",
}: ImageOverlayProps) {
  const content = (
    <>
      {/* Background Image */}
      <img
        src={imageSrc}
        alt={title}
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center px-6">
        <h2 className="text-3xl md:text-5xl font-serif font-semibold text-white mb-2">
          {title}
        </h2>
        {subtitle && (
          <p className="text-lg md:text-2xl font-serif text-white mb-4">
            {subtitle}
          </p>
        )}
        {ctaText && (
          <a
            href={ctaLink}
            className="bg-white text-black px-6 py-2 rounded-md hover:bg-gray-200 transition"
          >
            {ctaText}
          </a>
        )}
      </div>
    </>
  );

  // Wrap in Link if ctaLink is provided
  return ctaLink ? (
    <Link href={ctaLink} scroll={false} className={`relative w-full h-96 md:h-[500px] rounded-xl overflow-hidden block ${className}`}>
      {content}
    </Link>
  ) : (
    <div className={`relative w-full h-96 md:h-[500px] rounded-xl overflow-hidden ${className}`}>
      {content}
    </div>
  );
}