export default function Features() {
  const features = [
    {
      number: "1",
      title: "Secure Google Authentication",
      description: "Enterprise-grade security with Supabase Auth"
    },
    {
      number: "2",
      title: "Interactive World Map",
      description: "Explore destinations with Mapbox-powered markers"
    },
    {
      number: "3",
      title: "Rich Photo Stories",
      description: "Upload photos with captions and geolocation tags"
    },
    {
      number: "4",
      title: "Blazing Fast Performance",
      description: "Next.js 15 optimized for instant page loads"
    },
    {
      number: "5",
      title: "Engage & Connect",
      description: "Like and interact with the travel community"
    },
    {
      number: "6",
      title: "Real-time Updates",
      description: "Stay connected with live timestamps and feeds"
    }
  ];

  const floatingCaptions = [
    { text: "Share", top: "10%", right: "20%", size: "4rem", rotate: "-5deg" },
    { text: "Explore", top: "25%", right: "5%", size: "3.5rem", rotate: "8deg" },
    { text: "Discover", top: "45%", right: "15%", size: "5rem", rotate: "-3deg" },
    { text: "Connect", top: "60%", right: "25%", size: "3.8rem", rotate: "6deg" },
    { text: "Travel", top: "75%", right: "10%", size: "4.5rem", rotate: "-7deg" },
    { text: "Adventure", top: "88%", right: "18%", size: "4.2rem", rotate: "4deg" }
  ];

  return (
    <section id="features" className="min-h-screen bg-[#E8E6E1] relative flex items-center overflow-hidden">
      <div className="w-full px-8 md:px-16 py-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Left Side - Header and Features */}
            <div>
              {/* Header */}
              <div className="mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-[#2c2c2c] mb-6">
                  Why TravelGram?
                </h2>
                <p className="text-[#6c6c6c] leading-relaxed text-base md:text-lg">
                  Experience travel sharing like never before. We&apos;ve built features that make documenting and discovering adventures effortless and inspiring.
                </p>
              </div>

              {/* Features List with Maze Pattern */}
              <div className="relative">
                {/* Features */}
                <div className="space-y-8">
                  {features.map((feature, index) => (
                    <div key={index} className="relative pl-20 group">
                      {/* Number Circle */}
                      <div className="absolute left-0 top-0 w-10 h-10 bg-[#3b604a] text-white rounded-full flex items-center justify-center font-bold text-lg shadow-md group-hover:scale-110 transition-transform duration-300 z-10">
                        {feature.number}
                      </div>

                      {/* Maze-like Dashed Lines */}
                      {index < features.length - 1 && (
                        <div className="absolute left-5 top-10">
                          {/* Alternating pattern - zigzag down */}
                          {index % 2 === 0 ? (
                            <>
                              {/* Down */}
                              <div className="w-0.5 h-8 border-l-2 border-dashed border-[#3b604a]/40"></div>
                              {/* Right */}
                              <div className="w-12 h-0.5 border-t-2 border-dashed border-[#3b604a]/40"></div>
                              {/* Down */}
                              <div className="ml-12 w-0.5 h-8 border-l-2 border-dashed border-[#3b604a]/40"></div>
                            </>
                          ) : (
                            <>
                              {/* Down */}
                              <div className="w-0.5 h-8 border-l-2 border-dashed border-[#3b604a]/40"></div>
                              {/* Left */}
                              <div className="-ml-12 w-12 h-0.5 border-t-2 border-dashed border-[#3b604a]/40"></div>
                              {/* Down */}
                              <div className="-ml-12 w-0.5 h-8 border-l-2 border-dashed border-[#3b604a]/40"></div>
                            </>
                          )}
                        </div>
                      )}

                      {/* Content */}
                      <div>
                        <h3 className="text-xl font-bold text-[#2c2c2c] mb-1">
                          {feature.title}
                        </h3>
                        <p className="text-[#6c6c6c] text-sm">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side - Floating Captions */}
            <div className="hidden md:block relative h-[600px]">
              {floatingCaptions.map((caption, index) => (
                <div
                  key={index}
                  className="absolute text-[#2c2c2c]/20 font-bold pointer-events-none select-none"
                  style={{
                    top: caption.top,
                    right: caption.right,
                    fontSize: caption.size,
                    transform: `rotate(${caption.rotate})`
                  }}
                >
                  {caption.text}
                </div>
              ))}
              
              {/* Decorative circles */}
              <div className="absolute top-[15%] right-[30%] w-32 h-32 border-2 border-dashed border-[#3b604a]/10 rounded-full"></div>
              <div className="absolute top-[50%] right-[40%] w-24 h-24 border-2 border-dashed border-[#3b604a]/10 rounded-full"></div>
              <div className="absolute bottom-[20%] right-[15%] w-40 h-40 border-2 border-dashed border-[#3b604a]/10 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
