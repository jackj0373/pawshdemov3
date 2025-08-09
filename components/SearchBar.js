const breeds = ["Ragdoll","Persian","Maine Coon","Bengal","Siamese","Sphynx"];
const states = ["WA","OR","CA","TX","NY","FL"];

function SearchBar() {
  return (
    <form className="mt-6 flex flex-wrap justify-center gap-3">
      <select className="w-40 rounded border-gray-300 p-2 focus:border-pawshPink focus:ring-pawshPink">
        <option value="">Breed</option>
        {breeds.map((b) => (
          <option key={b} value={b}>{b}</option>
        ))}
      </select>
      <select className="w-32 rounded border-gray-300 p-2 focus:border-pawshPink focus:ring-pawshPink">
        <option value="">State</option>
        {states.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <select className="w-32 rounded border-gray-300 p-2 focus:border-pawshPink focus:ring-pawshPink">
        <option value="">Age</option>
        <option value="kitten">Kitten</option>
        <option value="adult">Adult</option>
      </select>
      <button type="submit" className="rounded bg-pawshPink px-4 py-2 font-medium text-white hover:bg-pawshBlue">Search</button>
    </form>
  );
}

export default SearchBar;
