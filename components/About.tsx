import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="min-h-screen bg-white relative flex items-center">
      <div className="w-full px-8 md:px-16 py-12">
        <div className="grid md:grid-cols-2 gap-16 items-center max-w-[1400px] mx-auto">
          {/* Left Side - Text Content */}
          <div className="space-y-6 max-w-[500px]">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2c2c2c] mb-6">
              About TravelGram
            </h2>
            <p className="text-[#6c6c6c] leading-relaxed text-base md:text-lg">
              Born from a passion for exploration and storytelling, TravelGram is more than just a platform—it&apos;s a global community of wanderers, adventurers, and dreamers.
            </p>
            <p className="text-[#6c6c6c] leading-relaxed text-base md:text-lg">
              We believe every journey has a story worth sharing. Whether you&apos;re scaling mountain peaks, wandering through ancient cities, or discovering hidden coastal gems, your experiences inspire others to explore the world.
            </p>
            <p className="text-[#6c6c6c] leading-relaxed text-base md:text-lg">
              Our mission is simple: connect travelers across the globe, celebrate diverse cultures, and make the world feel a little smaller—one photo, one story, one adventure at a time.
            </p>
            <div className="pt-6">
              <div className="flex items-center gap-8">
                <div>
                  <div className="text-3xl font-bold text-[#3b604a]">180+</div>
                  <div className="text-sm text-[#6c6c6c]">Countries</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#3b604a]">10K+</div>
                  <div className="text-sm text-[#6c6c6c]">Travelers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#3b604a]">50K+</div>
                  <div className="text-sm text-[#6c6c6c]">Stories Shared</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="relative h-[400px] md:h-[450px] overflow-hidden rounded-sm">
            <Image
              src="/images/p3.jpg"
              alt="Travelers exploring the world"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
