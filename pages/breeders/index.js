import Header from '../../components/Header';
import BreederCard from '../../components/BreederCard';
import { breeders } from '../../data/sampleData';

export default function BreedersPage() {
  return (
    <>
      <Header />
      <section className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">Breeders</h1>
        <p className="mt-2 max-w-2xl text-gray-600">Browse verified and in-review breeders. Click a card to learn more about their cattery, available cats and breeding practices.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {breeders.map((breeder) => (
            <BreederCard key={breeder.id} breeder={breeder} />
          ))}
        </div>
      </section>
    </>
  );
}
