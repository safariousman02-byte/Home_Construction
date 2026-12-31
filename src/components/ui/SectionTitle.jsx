// Props: children (text)
export default function SectionTitle({ children }) {
  return (
    <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-3">
      {children}
    </p>
  );
}
