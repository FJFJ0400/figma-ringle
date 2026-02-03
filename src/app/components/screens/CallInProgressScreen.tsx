import { Mic, Volume2, MessageSquare, Phone } from 'lucide-react';
import { StatusBar } from '@/app/components/StatusBar';
import { useState, useEffect } from 'react';

interface CallInProgressScreenProps {
  tutorName: string;
  onEndCall: () => void;
}

export function CallInProgressScreen({ tutorName, onEndCall }: CallInProgressScreenProps) {
  const [duration, setDuration] = useState(43);

  useEffect(() => {
    const timer = setInterval(() => {
      setDuration((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-purple-800 to-blue-900 text-white flex flex-col">
      <StatusBar time="20:41" battery={80} showCallIndicator />

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-32 h-32 bg-purple-400 rounded-full flex items-center justify-center text-white text-5xl mb-8">
          {tutorName[0]}
        </div>

        <h1 className="text-4xl mb-4">{tutorName}</h1>
        <p className="text-purple-300 text-xl mb-12">{formatTime(duration)}</p>

        <div className="w-full max-w-md bg-purple-800/50 rounded-3xl p-6 mb-8">
          <p className="text-white/90 leading-relaxed">
            Of course! Here's a gentle version you might like in Korean style tone:
          </p>
          <p className="text-white/90 leading-relaxed mt-4">
            "걱정 마, gimyeongjae! 오늘은 간단히 할께. 자기 전에 자연이나 여행에 관한
          </p>
        </div>
      </div>

      <div className="pb-12 px-6">
        <div className="flex justify-around items-center mb-8">
          <button className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <Mic size={28} />
            </div>
            <span className="text-sm">소리끔</span>
          </button>

          <button className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
              <Volume2 size={28} className="text-purple-900" />
            </div>
            <span className="text-sm">스피커</span>
          </button>

          <button className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <MessageSquare size={28} />
            </div>
            <span className="text-sm">모두 보기</span>
          </button>
        </div>

        <button
          onClick={onEndCall}
          className="w-32 h-32 bg-red-500 rounded-full flex items-center justify-center mx-auto"
        >
          <Phone size={48} className="rotate-[135deg]" />
        </button>
      </div>
    </div>
  );
}
