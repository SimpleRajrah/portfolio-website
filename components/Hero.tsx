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


        <div className="max-w-full md:max-w-5xl mx-auto mb-14">

          <h1 className="text-lg font-light leading-snug mb-5 text-center md:text-left">
            {heroSubtitle}
          </h1>

      
          
        </div>


        {/* ===== Portfolio Grid ===== */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
  
  <ImageOverlay
    imageSrc="/researches.png"
    title="Research"
    ctaLink="research"
  />

  <ImageOverlay
    imageSrc="/teaching-banner.jpeg"
    title="Teaching"
    ctaLink="teaching"
  />

  <ImageOverlay
    imageSrc="/initiative-banner.png"
    title="Initiatives"
    ctaLink="projects-engagements"
  />

</div>

      </div>
    </section>
  );
}