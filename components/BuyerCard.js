import Link from 'next/link';
import VerificationBadge from './VerificationBadge';

const BuyerCard = ({ buyer }) => {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow hover:shadow-lg">
      <img src={buyer.image} alt={buyer.name} className="h-48 w-full object-cover" />
      <div className="p-4">
        <h3 className="flex items-center text-xl font-bold text-gray-900">
          <Link href={`/buyers/${buyer.id}`}>
            <a className="hover:text-pawshPink">{buyer.name}</a>
          </Link>
          <VerificationBadge verified={buyer.verified} />
        </h3>
        <p className="mt-1 text-sm text-gray-600">{buyer.location}</p>
        <p className="mt-2 text-sm text-gray-600 line-clamp-3">{buyer.bio}</p>
        <Link href={`/buyers/${buyer.id}`}>
          <a className="mt-4 inline-block text-sm font-medium text-pawshPink hover:underline">View Profile →</a>
        </Link>
      </div>
    </div>
  );
};

export default BuyerCard;
