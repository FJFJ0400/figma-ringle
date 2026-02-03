import { ChevronRight, Flame, Menu } from 'lucide-react';
import { Toggle } from '@/app/components/Toggle';

interface CallSettingsScreenProps {
  settings: any;
  onNavigate: (screen: string) => void;
  onNavigateToMain?: () => void;
}

export function CallSettingsScreen({ settings, onNavigate, onNavigateToMain }: CallSettingsScreenProps) {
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
          <button 
            className="py-4 px-4 border-b-2 border-transparent text-gray-400"
            onClick={onNavigateToMain}
          >
            전화
          </button>
          <button className="py-4 px-4 border-b-2 border-purple-600 text-black">
            맞춤설정
          </button>
          <button className="py-4 px-4 border-b-2 border-transparent text-gray-400">
            전화내역
          </button>
        </div>
      </div>

      <div className="px-6 mt-8 mb-6">
        <h2 className="text-xl mb-4">공통 설정</h2>
        
        <button
          onClick={() => onNavigate('schedule')}
          className="w-full bg-gray-50 p-5 rounded-2xl flex items-center justify-between mb-3"
        >
          <span className="text-lg">일정</span>
          <div className="flex items-center gap-2">
            <span className="text-gray-500">주 7회</span>
            <ChevronRight className="text-gray-400" />
          </div>
        </button>

        <button
          onClick={() => onNavigate('tutor')}
          className="w-full bg-gray-50 p-5 rounded-2xl flex items-center justify-between mb-3"
        >
          <span className="text-lg">튜터</span>
          <div className="flex items-center gap-2">
            <span className="text-gray-500">{settings.tutor || 'Gwen'}</span>
            <ChevronRight className="text-gray-400" />
          </div>
        </button>

        <button
          onClick={() => onNavigate('name')}
          className="w-full bg-gray-50 p-5 rounded-2xl flex items-center justify-between mb-3"
        >
          <span className="text-lg">내 이름</span>
          <div className="flex items-center gap-2">
            <span className="text-gray-500">
              {settings.name ? `${settings.firstName} ${settings.lastName}` : 'yeongjae Kim'}
            </span>
            <ChevronRight className="text-gray-400" />
          </div>
        </button>
      </div>

      <div className="px-6 mb-6">
        <h2 className="text-xl mb-4">일반 전화</h2>
        
        <button
          onClick={() => onNavigate('curriculum')}
          className="w-full bg-gray-50 p-5 rounded-2xl flex items-center justify-between mb-3"
        >
          <span className="text-lg">커리클럼</span>
          <div className="flex items-center gap-2">
            <span className="text-gray-500">
              주제 {settings.curriculums?.length || 7}개
            </span>
            <ChevronRight className="text-gray-400" />
          </div>
        </button>
      </div>

      <div className="px-6 mb-6">
        <h2 className="text-xl mb-4">그 외 전화</h2>
        
        <div className="bg-gray-50 p-5 rounded-2xl mb-3">
          <span className="text-lg text-gray-700">롤플레잉/디스커션 알림</span>
        </div>

        <div className="bg-gray-50 p-5 rounded-2xl flex items-center justify-between">
          <span className="text-lg">화상 수업 리뷰</span>
          <Toggle defaultChecked={true} />
        </div>
      </div>
    </div>
  );
}
