export default function Posts() {
  const posts = [
    {
      id: 1,
      video: "/videos/p1.mp4",
      username: "emma_travels",
      location: "Santorini, Greece",
      likes: "2.4K",
      caption: "Sunset views that take your breath away 🌅"
    },
    {
      id: 2,
      video: "/videos/p2.mp4",
      username: "alex_adventure",
      location: "Tokyo, Japan",
      likes: "3.1K",
      caption: "Lost in the neon lights of Shibuya ✨"
    },
    {
      id: 3,
      video: "/videos/p3.mp4",
      username: "maya_explorer",
      location: "Bali, Indonesia",
      likes: "1.8K",
      caption: "Paradise found in the rice terraces 🌾"
    },
    {
      id: 4,
      video: "/videos/p4.mp4",
      username: "liam_wanderer",
      location: "Iceland",
      likes: "4.2K",
      caption: "Chasing waterfalls and northern lights 💫"
    }
  ];

  return (
    <section id="posts" className="py-16 bg-[#E8E6E1] relative">
      <div className="w-full px-8 md:px-16">
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="max-w-[500px] mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2c2c2c] mb-6">
              Trending Adventures
            </h2>
            <p className="text-[#6c6c6c] leading-relaxed text-base md:text-lg">
              See what travelers around the world are sharing right now. Get inspired by their incredible journeys.
            </p>
          </div>

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {posts.map((post) => (
              <div 
                key={post.id}
                className="bg-white rounded-sm overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group"
              >
                {/* Video */}
                <div className="relative aspect-[9/16] bg-gray-200 overflow-hidden">
                  <video
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    autoPlay
                    loop
                    muted
                    playsInline
                  >
                    <source src={post.video} type="video/mp4" />
                  </video>
                  
                  {/* Play indicator overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                </div>

                {/* Post Info */}
                <div className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#3b604a] rounded-full flex items-center justify-center text-white font-bold">
                      {post.username[0].toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-[#2c2c2c] text-sm truncate">
                        @{post.username}
                      </h4>
                      <p className="text-xs text-[#6c6c6c] truncate">{post.location}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[#6c6c6c] mb-3 line-clamp-2">
                    {post.caption}
                  </p>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-[#6c6c6c] font-medium">{post.likes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
