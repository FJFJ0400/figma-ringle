import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { TutorCard } from '@/app/components/TutorCard';
import { OptionButton } from '@/app/components/OptionButton';
import { useState } from 'react';

interface TutorSelectionScreenProps {
  onClose: () => void;
  onComplete: (data: any) => void;
}

export function TutorSelectionScreen({ onClose, onComplete }: TutorSelectionScreenProps) {
  const [selectedTutor, setSelectedTutor] = useState('Gwen');
  const [difficulty, setDifficulty] = useState('Intermediate');
  const [speed, setSpeed] = useState('보통');
  const [duration, setDuration] = useState('5분');
  const [currentTutorIndex, setCurrentTutorIndex] = useState(0);

  const tutors = [
    { name: 'Gwen', description: '밝은 활기찬', initial: 'G', color: 'bg-purple-500' },
    { name: 'Chris', description: '밝은 활기찬', initial: 'C', color: 'bg-blue-500' },
  ];

  const handleNext = () => {
    if (currentTutorIndex < tutors.length - 1) {
      setCurrentTutorIndex(currentTutorIndex + 1);
      setSelectedTutor(tutors[currentTutorIndex + 1].name);
    }
  };

  const handlePrev = () => {
    if (currentTutorIndex > 0) {
      setCurrentTutorIndex(currentTutorIndex - 1);
      setSelectedTutor(tutors[currentTutorIndex - 1].name);
    }
  };

  const handleComplete = () => {
    onComplete({
      tutor: selectedTutor,
      difficulty,
      speed,
      duration,
    });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="p-6 flex items-center justify-between">
        <h1 className="text-2xl">튜터</h1>
        <button onClick={onClose} className="p-2">
          <X size={24} className="text-gray-400" />
        </button>
      </div>

      <div className="px-6 mb-8">
        <div className="relative flex items-center gap-4 overflow-hidden">
          <div className="flex-1 overflow-hidden">
            <div 
              className="flex transition-transform duration-300"
              style={{ transform: `translateX(-${currentTutorIndex * 100}%)` }}
            >
              {tutors.map((tutor, idx) => (
                <div key={idx} className="w-full flex-shrink-0 pr-4">
                  <TutorCard {...tutor} />
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="flex justify-center gap-2 mt-4">
          {tutors.map((_, idx) => (
            <div
              key={idx}
              className={`h-2 rounded-full transition-all ${
                idx === currentTutorIndex ? 'w-8 bg-purple-600' : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="px-6 mb-6">
        <h2 className="text-xl mb-4">난이도 선택</h2>
        <div className="flex gap-3">
          <OptionButton
            label="Easy"
            selected={difficulty === 'Easy'}
            onClick={() => setDifficulty('Easy')}
          />
          <OptionButton
            label="Intermediate"
            selected={difficulty === 'Intermediate'}
            onClick={() => setDifficulty('Intermediate')}
          />
        </div>
      </div>

      <div className="px-6 mb-6">
        <h2 className="text-xl mb-4">속도 선택</h2>
        <div className="flex gap-3">
          <OptionButton
            label="보통"
            selected={speed === '보통'}
            onClick={() => setSpeed('보통')}
          />
          <OptionButton
            label="천천히"
            selected={speed === '천천히'}
            onClick={() => setSpeed('천천히')}
          />
        </div>
      </div>

      <div className="px-6 mb-8">
        <h2 className="text-xl mb-2">시간 선택</h2>
        <p className="text-gray-500 text-sm mb-4">종료 전 5분 단위로 연장할 수 있어요.</p>
        <div className="flex gap-3">
          <OptionButton
            label="5분"
            selected={duration === '5분'}
            onClick={() => setDuration('5분')}
          />
          <OptionButton
            label="10분"
            selected={duration === '10분'}
            onClick={() => setDuration('10분')}
          />
        </div>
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
