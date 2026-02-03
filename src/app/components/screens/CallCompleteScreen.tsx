import { X } from 'lucide-react';

interface CallCompleteScreenProps {
  onClose: () => void;
  onRequestAnalysis: () => void;
}

export function CallCompleteScreen({ onClose, onRequestAnalysis }: CallCompleteScreenProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="p-6 flex items-center justify-end">
        <button onClick={onClose} className="p-2">
          <X size={24} className="text-gray-400" />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-32 h-32 bg-green-500 rounded-full flex items-center justify-center mb-8">
          <svg
            className="w-20 h-20 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="text-3xl mb-12">대화를 완료했어요.</h1>

        <div className="w-full max-w-sm flex gap-4">
          <div className="flex-1 bg-purple-50 rounded-2xl p-6">
            <p className="text-gray-500 text-sm mb-2">말한 단어</p>
            <p className="text-4xl">0</p>
          </div>
          <div className="flex-1 bg-purple-50 rounded-2xl p-6">
            <p className="text-gray-500 text-sm mb-2">대화 시간</p>
            <p className="text-4xl">n/a</p>
          </div>
        </div>
      </div>

      <div className="px-6 pb-8">
        <div className="bg-purple-100 rounded-2xl p-4 mb-4">
          <p className="text-purple-900 text-sm text-center">
            AI 분석을 받으려면 최소 150단어가 필요해요.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onRequestAnalysis}
            className="flex-1 bg-white border-2 border-purple-700 text-purple-700 py-4 rounded-2xl text-lg"
          >
            AI 분석 요청
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-purple-700 text-white py-4 rounded-2xl text-lg"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
}
