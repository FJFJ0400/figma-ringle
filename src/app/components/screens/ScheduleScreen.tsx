import { X, ChevronRight, Plus } from 'lucide-react';

interface ScheduleScreenProps {
  onClose: () => void;
}

export function ScheduleScreen({ onClose }: ScheduleScreenProps) {
  const schedules = [
    { day: '수요일', time: '20:40', label: '일반 AI 전화' },
    { day: '목요일', time: '20:40', label: '일반 AI 전화' },
    { day: '금요일', time: '20:40', label: '일반 AI 전화' },
    { day: '토요일', time: '20:40', label: '일반 AI 전화' },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="p-6 flex items-center justify-between">
        <h1 className="text-2xl">일정 설정</h1>
        <button onClick={onClose} className="p-2">
          <X size={24} className="text-gray-400" />
        </button>
      </div>

      <div className="px-6 mb-6">
        <p className="text-gray-600">설정한 시간에 전화가 걸려와요.</p>
      </div>

      <div className="px-6 mb-4">
        <button className="w-full flex items-center justify-end py-4 border-b border-gray-200">
          <Plus size={24} className="text-gray-400" />
        </button>
      </div>

      {schedules.map((schedule, idx) => (
        <div key={idx} className="px-6 mb-6">
          <div className="flex items-center justify-between py-4 border-b border-gray-200">
            <span className="text-lg">{schedule.day}</span>
            <div className="flex items-center gap-4">
              <span className="bg-green-100 text-green-700 text-sm px-3 py-1 rounded">
                {schedule.label}
              </span>
              <span className="text-lg">{schedule.time}</span>
              <ChevronRight className="text-gray-400" />
            </div>
          </div>
          <button className="w-full flex items-center justify-end py-4">
            <Plus size={24} className="text-gray-400" />
          </button>
        </div>
      ))}

      <div className="mt-auto px-6 py-4 bg-gray-50">
        <p className="text-center text-gray-600">Asia/Seoul</p>
      </div>
    </div>
  );
}
