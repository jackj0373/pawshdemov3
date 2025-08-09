import Header from '../../components/Header';
import BuyerCard from '../../components/BuyerCard';
import { buyers } from '../../data/sampleData';

export default function BuyersPage() {
  return (
    <>
      <Header />
      <section className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">Buyers</h1>
        <p className="mt-2 max-w-2xl text-gray-600">Meet the people searching for a feline companion. Breeders can view profiles and reach out to suitable buyers.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {buyers.map((buyer) => (
            <BuyerCard key={buyer.id} buyer={buyer} />
          ))}
        </div>
      </section>
    </>
  );
}
