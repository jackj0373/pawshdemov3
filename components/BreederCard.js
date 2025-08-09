import Link from 'next/link';
import VerificationBadge from './VerificationBadge';

const BreederCard = ({ breeder }) => {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow hover:shadow-lg">
      <img src={breeder.image} alt={breeder.name} className="h-48 w-full object-cover" />
      <div className="p-4">
        <h3 className="flex items-center text-xl font-bold text-gray-900">
          <Link href={`/breeders/${breeder.id}`}>
            <a className="hover:text-pawshPink">{breeder.name}</a>
          </Link>
          <VerificationBadge verified={breeder.verified} />
        </h3>
        <p className="mt-1 text-sm text-gray-600">{breeder.location}</p>
        <p className="mt-1 text-sm text-gray-600">Breeds: {breeder.breeds.join(', ')}</p>
        {breeder.rating && (
          <p className="mt-1 text-sm text-yellow-600">Rating: {breeder.rating.toFixed(1)} / 5</p>
        )}
        <Link href={`/breeders/${breeder.id}`}>
          <a className="mt-4 inline-block text-sm font-medium text-pawshPink hover:underline">View Profile →</a>
        </Link>
      </div>
    </div>
  );
};

export default BreederCard;
