import Link from 'next/link';
import VerificationBadge from './VerificationBadge';

const CatCard = ({ cat }) => {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow hover:shadow-lg">
      <img src={cat.image} alt={cat.name} className="h-48 w-full object-cover" />
      <div className="p-4">
        <h3 className="flex items-center text-xl font-bold text-gray-900">
          <Link href={`/cats/${cat.id}`}>
            <a className="hover:text-pawshPink">{cat.name}</a>
          </Link>
          <VerificationBadge verified={cat.verified} />
        </h3>
        <p className="mt-1 text-sm text-gray-600">Breed: {cat.breed}</p>
        <p className="mt-1 text-sm text-gray-600">Age: {cat.age}</p>
        <p className="mt-2 text-lg font-semibold text-pawshPink">{cat.price}</p>
        <Link href={`/cats/${cat.id}`}>
          <a className="mt-4 inline-block text-sm font-medium text-pawshPink hover:underline">View Details →</a>
        </Link>
      </div>
    </div>
  );
};

export default CatCard;
