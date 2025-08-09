import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import HowItWorks from '../components/HowItWorks';
import PromiseSection from '../components/PromiseSection';
import CatCard from '../components/CatCard';
import BreederCard from '../components/BreederCard';
import { cats, breeders } from '../data/sampleData';

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <HowItWorks />
      <PromiseSection />
      <section id="find" className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900">Featured Cats</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cats.map((cat) => (
            <CatCard key={cat.id} cat={cat} />
          ))}
        </div>
      </section>
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900">Trusted Breeders</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {breeders.map((breeder) => (
            <BreederCard key={breeder.id} breeder={breeder} />
          ))}
        </div>
      </section>
    </>
  );
}
