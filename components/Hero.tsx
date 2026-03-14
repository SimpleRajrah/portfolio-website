"use client";

import ImageOverlay from "@/components/ImageOverlay";

interface HeroProps {
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
}

export default function Hero({
  heroTitle,
  heroSubtitle,
  heroCta,
}: HeroProps) {
  return (
    <section id="home" className="bg-white text-black w-full">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">

        {/* ===== Intro Section ===== */}
        <div className="max-w-full md:max-w-5xl mx-auto mb-14">
          {/* Hero Title */}
          <h1 className="text-3xl md:text-4xl font-serif font-semibold leading-snug mb-5 text-center md:text-left">
            {heroTitle}
          </h1>

          {/* Hero Subtitle */}
          <p className="text-lg md:text-xl text-gray-700 font-serif font-light leading-relaxed text-center md:text-left">
            {heroSubtitle}
          </p>
        </div>

        {/* ===== Portfolio Grid ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ImageOverlay
            imageSrc="/book1.jpeg"
            title="About"
            ctaLink="about" // nav section
            />
          <ImageOverlay
            imageSrc="/book1.jpeg"
            title="Research"
            ctaLink="research" // nav section
            />
          <ImageOverlay
            imageSrc="/book1.jpeg"
            title="Publications"
            ctaLink="publications" // nav section
            />
          <ImageOverlay
            imageSrc="/book1.jpeg"
            title="Teaching"
            ctaLink="teaching" // nav section
            />
            <ImageOverlay
            imageSrc="/book1.jpeg"
            title="Projects & Engagements"
            ctaLink="projects-engagements" // nav section
            />
            <ImageOverlay
            imageSrc="/book1.jpeg"
            title="Resume"
            ctaLink="resume" // nav section
            />
        </div>

      </div>
    </section>
  );
}