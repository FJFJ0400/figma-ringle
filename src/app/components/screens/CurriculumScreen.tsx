import { X } from 'lucide-react';
import { CurriculumCard } from '@/app/components/CurriculumCard';
import { useState } from 'react';

interface CurriculumScreenProps {
  onClose: () => void;
  onComplete: (selected: string[]) => void;
}

export function CurriculumScreen({ onClose, onComplete }: CurriculumScreenProps) {
  const [selected, setSelected] = useState<string[]>([
    '일상과 취미',
    '음식과 요리',
    '직장과 커리어',
    '사회와 가치관',
    '운동과 스포츠',
    '드라마와 영화',
    '기후, 환경, 자연',
  ]);

  const curriculums = [
    { id: '일상과 취미', title: '일상과 취미', icon: '🧩' },
    { id: '음식과 요리', title: '음식과 요리', icon: '🍽️' },
    { id: '직장과 커리어', title: '직장과 커리어', icon: '💼' },
    { id: '사회와 가치관', title: '사회와 가치관', icon: '🏛️' },
    { id: '운동과 스포츠', title: '운동과 스포츠', icon: '⚽' },
    { id: '드라마와 영화', title: '드라마와 영화', icon: '🎭' },
    { id: '기후, 환경, 자연', title: '기후, 환경, 자연', icon: '☀️' },
  ];

  const toggleSelection = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleComplete = () => {
    onComplete(selected);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="p-6 flex items-center justify-between">
        <h1 className="text-2xl">커리클럼</h1>
        <button onClick={onClose} className="p-2">
          <X size={24} className="text-gray-400" />
        </button>
      </div>

      <div className="px-6 mb-8">
        <p className="text-gray-600 mb-1">
          주제를 선택하고 나만의 커리클럼을 만들어 보세요.
        </p>
        <p className="text-gray-600">
          선택한 주제에 맞춰 랜덤으로 상황이 제시됩니다.
        </p>
      </div>

      <div className="px-6 flex-1 space-y-4 pb-24">
        {curriculums.map((curriculum) => (
          <CurriculumCard
            key={curriculum.id}
            title={curriculum.title}
            icon={curriculum.icon}
            selected={selected.includes(curriculum.id)}
            onClick={() => toggleSelection(curriculum.id)}
          />
        ))}
      </div>

      <div className="px-6 pb-8 mt-auto">
        <button
          onClick={handleComplete}
          className="w-full bg-purple-700 text-white py-4 rounded-2xl text-lg"
        >
          저장
        </button>
      </div>
    </div>
  );
}
