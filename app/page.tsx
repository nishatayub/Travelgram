import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import Posts from "@/components/Posts";
import Testimonials from "@/components/Testimonials";
import WelcomeBanner from "@/components/WelcomeBanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#E0D7C8]">
      {/* Hero Section */}
      <Hero />

      {/* About Us Section */}
      <About />

      {/* Features Section */}
      <Features />

      {/* Posts Section */}
      <Posts />

      {/* Testimonials Section */}
      <Testimonials />

      {/* Welcome Banner Section */}
      <WelcomeBanner />

    </main>
  );
}
