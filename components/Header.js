import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto flex flex-wrap items-center justify-between px-4 py-4">
        <Link href="/">
          <a className="text-3xl font-bold text-pawshPink">CatSpot</a>
        </Link>
        <nav className="space-x-6 text-gray-700 font-medium">
          <Link href="/#find">Find a Cat</Link>
          <Link href="/#how">How It Works</Link>
          <Link href="/#promise">Our Promise</Link>
          <Link href="/breeders">Breeders</Link>
          <Link href="/login" className="px-4 py-2 border border-pawshPink rounded-lg text-pawshPink hover:bg-pawshPink hover:text-white transition">Login</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
