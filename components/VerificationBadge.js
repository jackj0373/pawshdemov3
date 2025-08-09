const VerificationBadge = ({ verified }) => {
  if (!verified) return null;
  return (
    <span className="ml-2 inline-flex items-center rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-800">
      ✅ Verified
    </span>
  );
};

export default VerificationBadge;
