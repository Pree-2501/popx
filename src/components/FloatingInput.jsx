export default function FloatingInput({ label, required, ...props }) {
  return (
    <div className="relative mb-5">
      <input
        {...props}
        className="peer w-full border border-gray-300 rounded-md px-3 py-3 text-sm focus:outline-none focus:border-popxPurple bg-transparent"
        placeholder=" "
      />
      <label className="absolute left-3 -top-2 bg-white px-1 text-xs text-popxPurple transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-2 peer-focus:text-popxPurple peer-focus:text-xs">
        {label}{required && <span className="text-red-500">*</span>}
      </label>
    </div>
  );
}