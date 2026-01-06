import Image from "next/image";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      location: "San Francisco, USA",
      image: "/images/p1.jpg",
      text: "TravelGram has completely changed how I share my adventures. The map feature is brilliant—I can relive my entire journey visually!"
    },
    {
      name: "Marco Rossi",
      location: "Rome, Italy",
      image: "/images/p4.jpg",
      text: "As a travel photographer, this platform is a dream. The community is incredibly supportive and I've discovered so many hidden gems through others' posts."
    },
    {
      name: "Yuki Tanaka",
      location: "Tokyo, Japan",
      image: "/images/p5.jpg",
      text: "I love how easy it is to document my travels. The interface is beautiful and the map integration makes planning my next trip so much easier!"
    }
  ];

  return (
    <section id="testimonials" className="py-16 bg-white relative">
      <div className="w-full px-8 md:px-16">
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="max-w-[500px] mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2c2c2c] mb-6">
              Loved by Travelers
            </h2>
            <p className="text-[#6c6c6c] leading-relaxed text-base md:text-lg">
              Join thousands of explorers who are already sharing their stories and discovering the world through TravelGram.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-[#E8E6E1] p-6 rounded-sm"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden bg-gray-200">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#2c2c2c]">{testimonial.name}</h4>
                    <p className="text-sm text-[#6c6c6c]">{testimonial.location}</p>
                  </div>
                </div>
                <p className="text-[#6c6c6c] leading-relaxed text-base italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
