import { useRouter } from 'next/router';
import Header from '../../components/Header';
import VerificationBadge from '../../components/VerificationBadge';
import ContactModal from '../../components/ContactModal';
import CatCard from '../../components/CatCard';
import { breeders, cats } from '../../data/sampleData';

export default function BreederDetail() {
  const router = useRouter();
  const { id } = router.query;
  const breeder = breeders.find((b) => b.id === id);

  if (!breeder) {
    return (
      <>
        <Header />
        <section className="container mx-auto px-4 py-12">
          <p className="text-gray-700">Breeder not found.</p>
        </section>
      </>
    );
  }

  const breederCats = cats.filter((cat) => cat.breederId === breeder.id);

  return (
    <>
      <Header />
      <section className="container mx-auto px-4 py-12">
        <div className="flex flex-col gap-8 md:flex-row">
          <img src={breeder.image} alt={breeder.name} className="w-full rounded-lg object-cover md:w-1/3" />
          <div className="flex-1">
            <h1 className="flex items-center text-3xl font-bold text-gray-900">
              {breeder.name}
              <VerificationBadge verified={breeder.verified} />
            </h1>
            <p className="mt-2 text-gray-600">{breeder.location}</p>
            <p className="mt-2 text-gray-600">Breeds: {breeder.breeds.join(', ')}</p>
            <p className="mt-2 text-yellow-600">Rating: {breeder.rating.toFixed(1)} / 5</p>
            <p className="mt-4 text-gray-700">{breeder.bio}</p>
            <div className="mt-6">
              <ContactModal recipientName={breeder.name} triggerText="Contact breeder" />
            </div>
          </div>
        </div>
        {breederCats.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-semibold text-gray-900">Cats from {breeder.name}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {breederCats.map((cat) => (
                <CatCard key={cat.id} cat={cat} />
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
