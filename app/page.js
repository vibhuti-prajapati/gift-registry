import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import AboutMe from '@/components/AboutMe';
import WishlistGrid from '@/components/WishlistGrid';
import HowItWorks from '@/components/HowItWorks';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <AboutMe />
      <WishlistGrid />
      <HowItWorks />
      <Footer />
    </main>
  );
}
