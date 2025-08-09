import Header from '../../components/Header';
import CatCard from '../../components/CatCard';
import SearchBar from '../../components/SearchBar';
import { cats } from '../../data/sampleData';

export default function CatsPage() {
  return (
    <>
      <Header />
      <section className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">Find Your Cat</h1>
        <p className="mt-2 max-w-2xl text-gray-600">Search and filter through all cats available for adoption on CatSpot.</p>
        <SearchBar />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cats.map((cat) => (
            <CatCard key={cat.id} cat={cat} />
          ))}
        </div>
      </section>
    </>
  );
}
