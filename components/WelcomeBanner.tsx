import Link from "next/link";

export default function WelcomeBanner() {
  return (
    <section className="bg-gradient-to-r from-[#3b604a] to-[#5d8566] relative overflow-hidden">
      <div className="px-8 md:px-16 py-16 md:py-20">
        <div className="max-w-[1400px] mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Start Your Journey Today
          </h2>
          <p className="text-white/90 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Join our community of travelers and share your adventures with the world. Sign up now and start exploring!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/signup"
              className="bg-white text-[#3b604a] px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg min-w-[200px] text-center"
            >
              Get Started Free
            </Link>
            <Link
              href="#about"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors min-w-[200px] text-center"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2"></div>
    </section>
  );
}
