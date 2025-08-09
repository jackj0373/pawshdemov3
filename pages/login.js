import Header from '../components/Header';
import LoginSignup from '../components/LoginSignup';

export default function LoginPage() {
  return (
    <>
      <Header />
      <section className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg">
          <h1 className="mb-6 text-center text-3xl font-bold text-gray-900">Welcome to CatSpot</h1>
          <p className="mb-8 text-center text-gray-600">Log in to continue or create an account to get started.</p>
          <LoginSignup />
        </div>
      </section>
    </>
  );
}
