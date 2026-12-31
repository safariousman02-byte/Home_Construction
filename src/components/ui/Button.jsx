import { ArrowRight } from "lucide-react";

// Props: text (label), variant ('light' or 'dark'), onClick
export default function Button({ text, variant = "light", onClick }) {
  const styles =
    variant === "light"
      ? "bg-white text-black hover:bg-gray-200"
      : "bg-transparent border border-white/30 text-white hover:bg-white/10";

  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 px-6 py-3 rounded-full text-sm font-medium transition ${styles}`}
    >
      {text}
      {/* Circular arrow icon */}
      <span className="bg-black text-white rounded-full p-1.5">
        <ArrowRight size={14} />
      </span>
    </button>
  );
}
