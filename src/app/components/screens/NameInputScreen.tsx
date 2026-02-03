import { X } from 'lucide-react';
import { useState } from 'react';

interface NameInputScreenProps {
  onClose: () => void;
  onComplete: (firstName: string, lastName: string) => void;
}

export function NameInputScreen({ onClose, onComplete }: NameInputScreenProps) {
  const [firstName, setFirstName] = useState('yeongjae');
  const [lastName, setLastName] = useState('Kim');

  const handleComplete = () => {
    onComplete(firstName, lastName);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="p-6 flex items-center justify-between">
        <h1 className="text-2xl">내 이름</h1>
        <button onClick={onClose} className="p-2">
          <X size={24} className="text-gray-400" />
        </button>
      </div>

      <div className="px-6 mb-8">
        <p className="text-gray-600 mb-1">
          링글에서 사용할 통합 영어 이름을 알려주세요.
        </p>
        <p className="text-gray-600">
          전화할 때 튜터가 이 이름을 불러드려요!
        </p>
      </div>

      <div className="px-6 mb-6">
        <label className="block text-gray-700 mb-2">이름</label>
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200"
          placeholder="이름"
        />
      </div>

      <div className="px-6 mb-8">
        <label className="block text-gray-700 mb-2">성</label>
        <input
          type="text"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200"
          placeholder="성"
        />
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
