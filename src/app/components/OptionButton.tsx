interface OptionButtonProps {
  label: string;
  selected?: boolean;
  onClick?: () => void;
}

export function OptionButton({ label, selected = false, onClick }: OptionButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 rounded-xl border-2 transition-colors ${
        selected
          ? 'bg-purple-100 border-purple-600 text-purple-700'
          : 'bg-white border-gray-300 text-gray-700'
      }`}
    >
      {label}
    </button>
  );
}
