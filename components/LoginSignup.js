import { useState } from 'react';

const LoginSignup = () => {
  const [mode, setMode] = useState('login');
  const [role, setRole] = useState('buyer');

  return (
    <div className="mx-auto w-full max-w-md space-y-6 rounded-xl bg-white p-6 shadow">
      <div className="flex justify-center gap-4">
        <button
          className={`rounded-lg px-4 py-2 text-sm font-medium ${mode === 'login' ? 'bg-pawshPink text-white' : 'border border-gray-300 text-gray-700'}`}
          onClick={() => setMode('login')}
        >
          Log in
        </button>
        <button
          className={`rounded-lg px-4 py-2 text-sm font-medium ${mode === 'signup' ? 'bg-pawshPink text-white' : 'border border-gray-300 text-gray-700'}`}
          onClick={() => setMode('signup')}
        >
          Sign up
        </button>
      </div>
      {mode === 'login' ? (
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" required className="mt-1 w-full rounded border-gray-300 p-2 focus:border-pawshPink focus:ring-pawshPink" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input type="password" required className="mt-1 w-full rounded border-gray-300 p-2 focus:border-pawshPink focus:ring-pawshPink" />
          </div>
          <button type="submit" className="w-full rounded-lg bg-pawshPink px-4 py-2 text-sm font-medium text-white hover:bg-pawshBlue">Log in</button>
        </form>
      ) : (
        <form className="space-y-4">
          <div className="flex justify-center gap-4">
            <label className="inline-flex items-center">
              <input type="radio" name="role" value="buyer" checked={role === 'buyer'} onChange={() => setRole('buyer')} className="mr-2" />
              Buyer
            </label>
            <label className="inline-flex items-center">
              <input type="radio" name="role" value="breeder" checked={role === 'breeder'} onChange={() => setRole('breeder')} className="mr-2" />
              Breeder
            </label>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" required className="mt-1 w-full rounded border-gray-300 p-2 focus:border-pawshPink focus:ring-pawshPink" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" required className="mt-1 w-full rounded border-gray-300 p-2 focus:border-pawshPink focus:ring-pawshPink" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input type="password" required className="mt-1 w-full rounded border-gray-300 p-2 focus:border-pawshPink focus:ring-pawshPink" />
          </div>
          <button type="submit" className="w-full rounded-lg bg-pawshPink px-4 py-2 text-sm font-medium text-white hover:bg-pawshBlue">Create account</button>
        </form>
      )}
    </div>
  );
};

export default LoginSignup;
