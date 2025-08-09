import { useRouter } from 'next/router';
import Header from '../../components/Header';
import VerificationBadge from '../../components/VerificationBadge';
import ContactModal from '../../components/ContactModal';
import BreederCard from '../../components/BreederCard';
import { cats, breeders } from '../../data/sampleData';

export default function CatDetail() {
  const router = useRouter();
  const { id } = router.query;
  const cat = cats.find((c) => c.id === id);

  if (!cat) {
    return (
      <>
        <Header />
        <section className="container mx-auto px-4 py-12">
          <p className="text-gray-700">Cat not found.</p>
        </section>
      </>
    );
  }

  const breeder = breeders.find((b) => b.id === cat.breederId);

  return (
    <>
      <Header />
      <section className="container mx-auto px-4 py-12">
        <div className="flex flex-col gap-8 md:flex-row">
          <img src={cat.image} alt={cat.name} className="w-full rounded-lg object-cover md:w-1/2" />
          <div className="flex-1">
            <h1 className="flex items-center text-3xl font-bold text-gray-900">
              {cat.name}
              <VerificationBadge verified={cat.verified} />
            </h1>
            <p className="mt-2 text-gray-600">Breed: {cat.breed}</p>
            <p className="mt-2 text-gray-600">Age: {cat.age}</p>
            <p className="mt-2 text-gray-700">{cat.description}</p>
            <p className="mt-4 text-2xl font-semibold text-pawshPink">{cat.price}</p>
            <div className="mt-6">
              <ContactModal recipientName={cat.name} triggerText="Inquire about this cat" />
            </div>
          </div>
        </div>
        {breeder && (
          <div className="mt-12">
            <h2 className="text-2xl font-semibold text-gray-900">About the breeder</h2>
            <p className="mt-2 max-w-2xl text-gray-600">
              This cat is raised by {breeder.name}. Learn more about their cattery below.
            </p>
            <div className="mt-6 max-w-xl">
              <BreederCard breeder={breeder} />
            </div>
          </div>
        )}
      </section>
    </>
  );
}
