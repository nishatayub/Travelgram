import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen bg-[#E8E6E1] relative">
      <div className="px-8 md:px-16 py-12">
        <div className="max-w-[500px]">
          <h1 className="text-4xl md:text-5xl font-bold text-[#2c2c2c] mb-6">
            Explore the World
          </h1>
          <p className="text-[#6c6c6c] leading-relaxed text-base md:text-lg">
            Share your travel adventures and discover breathtaking destinations through the eyes of fellow explorers. Every journey tells a story, every photo captures a moment worth sharing.
          </p>
        </div>

        {/* Masonry Gallery */}
        <div className="mt-16 relative h-[600px] md:h-[700px]">
          {/* Dragon's pew - Top Left */}
          <div className="absolute left-0 top-0 w-[180px] md:w-[220px] group">
            <div className="relative h-[240px] md:h-[280px] overflow-hidden rounded-sm bg-gray-200">
              <Image
                src="/images/p1.jpg"
                alt="Dragon's pew"
                fill
                sizes="(max-width: 768px) 180px, 220px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <p className="text-sm text-[#6c6c6c] mt-2">
              Mountain Peaks
            </p>
          </div>

          {/* Donair - Left Middle */}
          <div className="absolute left-[12%] md:left-[14%] top-[200px] md:top-[240px] w-[220px] md:w-[280px] group">
            <div className="relative h-[280px] md:h-[320px] overflow-hidden rounded-sm bg-gray-200">
              <Image
                src="/images/p6.jpg"
                alt="Coastal Journey"
                fill
                sizes="(max-width: 768px) 220px, 280px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <p className="text-sm text-[#6c6c6c] mt-2">
              Coastal Journey
            </p>
          </div>

          {/* Rupernick - Center */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[100px] md:top-[120px] w-[260px] md:w-[320px] group z-10">
            <div className="relative h-[340px] md:h-[400px] overflow-hidden rounded-sm shadow-xl bg-gray-200">
              <Image
                src="/images/p3.jpg"
                alt="Hidden Gems"
                fill
                sizes="(max-width: 768px) 260px, 320px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <p className="text-sm text-[#6c6c6c] mt-2 flex items-center gap-2">
              <span className="text-lg">⬤</span> Hidden Gems
            </p>
          </div>

          {/* Galena III - Right Middle */}
          <div className="absolute right-[12%] md:right-[14%] top-[200px] md:top-[240px] w-[220px] md:w-[280px] group">
            <div className="relative h-[280px] md:h-[320px] overflow-hidden rounded-sm bg-gray-200">
              <Image
                src="/images/p4.jpg"
                alt="Urban Wonders"
                fill
                sizes="(max-width: 768px) 220px, 280px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <p className="text-sm text-[#6c6c6c] mt-2 flex items-center gap-2">
              <span className="text-lg">↗</span> Urban Wonders
            </p>
          </div>

          {/* Leo the man - Top Right */}
          <div className="absolute right-0 top-0 w-[180px] md:w-[220px] group">
            <div className="relative h-[240px] md:h-[280px] overflow-hidden rounded-sm bg-gray-200">
              <Image
                src="/images/p5.jpg"
                alt="Sunset Views"
                fill
                sizes="(max-width: 768px) 180px, 220px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <p className="text-sm text-[#6c6c6c] mt-2 flex items-center gap-2">
              <span className="text-lg">↗</span> Sunset Views
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
