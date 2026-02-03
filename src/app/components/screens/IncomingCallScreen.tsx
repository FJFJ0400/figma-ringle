import { StatusBar } from '@/app/components/StatusBar';
import { AlarmClock, Phone, X } from 'lucide-react';

interface IncomingCallScreenProps {
  tutorName: string;
  onAccept: () => void;
  onReject: () => void;
}

export function IncomingCallScreen({ tutorName, onAccept, onReject }: IncomingCallScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-900 via-purple-900 to-blue-900 text-white flex flex-col">
      <StatusBar time="20:40" battery={80} />

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="flex items-center gap-2 mb-12">
          <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
              <circle cx="12" cy="12" r="10" />
            </svg>
          </div>
          <span className="text-white/80">Ringle 음성 통화...</span>
        </div>

        <h1 className="text-5xl mb-24">{tutorName}</h1>
      </div>

      <div className="pb-16 px-6">
        <button className="w-full flex flex-col items-center gap-3 mb-12">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <AlarmClock size={28} />
          </div>
          <span className="text-sm">나중에 보기</span>
        </button>

        <div className="flex justify-around items-center">
          <button
            onClick={onReject}
            className="flex flex-col items-center gap-3"
          >
            <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center">
              <X size={40} strokeWidth={3} />
            </div>
            <span className="text-sm">거절</span>
          </button>

          <button
            onClick={onAccept}
            className="flex flex-col items-center gap-3"
          >
            <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center">
              <Phone size={40} />
            </div>
            <span className="text-sm">응답</span>
          </button>
        </div>
      </div>
    </div>
  );
}
