import { ShieldCheck, Search, UserCheck, Home } from 'lucide-react';

const steps = [
  {
    title: 'We Vet Breeders',
    description: 'Each breeder passes strict health and ethics checks.',
    icon: <ShieldCheck size={32} className="text-pawshPink" />,
  },
  {
    title: 'Find Your Cat',
    description: 'Browse verified cats and filter by breed, location and price.',
    icon: <Search size={32} className="text-pawshPink" />,
  },
  {
    title: 'Verified Buyers',
    description: 'Set up a profile so breeders know you’re serious and caring.',
    icon: <UserCheck size={32} className="text-pawshPink" />,
  },
  {
    title: 'Bring Them Home',
    description: 'Finalize the adoption with our guidance and health guarantee.',
    icon: <Home size={32} className="text-pawshPink" />,
  },
];

const HowItWorks = () => {
  return (
    <section id="how" className="bg-white py-16">
      <h2 className="text-center text-3xl font-bold text-gray-900">How CatSpot Works</h2>
      <div className="container mx-auto mt-8 grid gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <div key={step.title} className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-pawshPink/50">
              {step.icon}
            </div>
            <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
            <p className="text-sm text-gray-600">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
