export default function Button({ text, type = "button", onClick, className }) {
  return (
    <>
      <button
        type={type}
        onClick={onClick}
        className={`border p-3 rounded-full text-lg font-bold cursor-pointer ${className}`}
      >
        {text}
      </button>
    </>
  );
}
