import { Flame, Menu } from 'lucide-react';

interface MainCallScreenProps {
  tutorName: string;
  onStartCall: () => void;
  onNavigateToSettings?: () => void;
}

export function MainCallScreen({ tutorName, onStartCall, onNavigateToSettings }: MainCallScreenProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col pb-20">
      <div className="p-6 flex items-center justify-between">
        <h1 className="text-2xl">AI 전화</h1>
        <div className="flex items-center gap-4">
          <button className="p-2">
            <Flame size={24} className="text-blue-400" />
          </button>
          <button className="p-2">
            <Menu size={24} />
          </button>
        </div>
      </div>

      <div className="border-b border-gray-200">
        <div className="flex px-6">
          <button className="py-4 px-4 border-b-2 border-purple-600 text-black">
            전화
          </button>
          <button 
            className="py-4 px-4 border-b-2 border-transparent text-gray-400"
            onClick={onNavigateToSettings}
          >
            맞춤설정
          </button>
          <button className="py-4 px-4 border-b-2 border-transparent text-gray-400">
            전화내역
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-48 h-48 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 text-8xl mb-8 border-4 border-purple-200">
          {tutorName[0]}
        </div>

        <div className="flex items-center gap-3 mb-4">
          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
            밝은
          </span>
          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
            활기찬
          </span>
        </div>

        <h2 className="text-3xl mb-4">{tutorName}</h2>
        <div className="flex gap-2 text-gray-500 mb-12">
          <span>#미국</span>
          <span>#여성</span>
        </div>
      </div>

      <div className="px-6 pb-8">
        <button
          onClick={onStartCall}
          className="w-full bg-purple-700 text-white py-5 rounded-2xl text-xl"
        >
          바로 전화하기
        </button>
      </div>
    </div>
  );
}
