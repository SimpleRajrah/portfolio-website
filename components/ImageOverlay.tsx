"use client";

import Link from "next/link";
import Image from "next/image";

interface ImageOverlayProps {
  imageSrc: string;
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  className?: string;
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
      <Image
        src={imageSrc}
        alt={title}
        fill
        priority={false}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center px-6">
        <h2 className="text-3xl md:text-5xl font-serif font-semibold text-white mb-2">
          {title}
        </h2>

        {subtitle && (
          <p className="text-lg md:text-xl font-serif text-white mb-4">
            {subtitle}
          </p>
        )}

        {ctaText && (
          <span className="bg-white text-black px-5 py-2 text-sm font-medium">
            {ctaText}
          </span>
        )}
      </div>
    </>
  );

  const baseStyle =
    "relative w-full h-[320px] md:h-[420px] overflow-hidden rounded-md block";

  return ctaLink ? (
    <Link href={ctaLink} scroll={false} className={`${baseStyle} ${className}`}>
      {content}
    </Link>
  ) : (
    <div className={`${baseStyle} ${className}`}>
      {content}
    </div>
  );
}