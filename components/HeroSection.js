import SearchBar from './SearchBar';

const HeroSection = () => {
  return (
    <section className="bg-pawshBlue py-20 text-center">
      <div className="container mx-auto px-4">
        <h1 className="mx-auto max-w-4xl text-5xl font-bold text-gray-900">
          Find your perfect cat
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-700">
          Ethical breeders. Healthy cats. Loving homes.
        </p>
        <SearchBar />
      </div>
    </section>
  );
};

export default HeroSection;
