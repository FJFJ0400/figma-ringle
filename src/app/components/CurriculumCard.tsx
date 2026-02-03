import { ChevronDown } from 'lucide-react';

interface CurriculumCardProps {
  title: string;
  icon: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
}

export function CurriculumCard({ title, icon, selected = false, onClick }: CurriculumCardProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full p-6 rounded-2xl border-2 flex items-center justify-between transition-colors ${
        selected
          ? 'bg-purple-100 border-purple-600'
          : 'bg-purple-50 border-purple-600'
      }`}
    >
      <div className="flex items-center gap-4">
        <div className={`p-2 rounded-xl ${selected ? 'bg-purple-600' : 'bg-purple-600'}`}>
          <div className="w-6 h-6 text-white flex items-center justify-center">
            ✓
          </div>
        </div>
        <div className="text-purple-400 text-3xl">{icon}</div>
        <span className="text-lg">{title}</span>
      </div>
      <ChevronDown className="text-gray-400" />
    </button>
  );
}
