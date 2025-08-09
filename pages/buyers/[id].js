import { useRouter } from 'next/router';
import Header from '../../components/Header';
import VerificationBadge from '../../components/VerificationBadge';
import ContactModal from '../../components/ContactModal';
import { buyers } from '../../data/sampleData';

export default function BuyerDetail() {
  const router = useRouter();
  const { id } = router.query;
  const buyer = buyers.find((b) => b.id === id);

  if (!buyer) {
    return (
      <>
        <Header />
        <section className="container mx-auto px-4 py-12">
          <p className="text-gray-700">Buyer not found.</p>
        </section>
      </>
    );
  }

  return (
    <>
      <Header />
      <section className="container mx-auto px-4 py-12">
        <div className="flex flex-col gap-8 md:flex-row">
          <img src={buyer.image} alt={buyer.name} className="w-full rounded-lg object-cover md:w-1/3" />
          <div className="flex-1">
            <h1 className="flex items-center text-3xl font-bold text-gray-900">
              {buyer.name}
              <VerificationBadge verified={buyer.verified} />
            </h1>
            <p className="mt-2 text-gray-600">{buyer.location}</p>
            <p className="mt-4 text-gray-700">{buyer.bio}</p>
            <div className="mt-6">
              <ContactModal recipientName={buyer.name} triggerText="Contact buyer" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
