import { Signal, Battery, Smartphone } from 'lucide-react';
import { useState, useEffect } from 'react';

interface StatusBarProps {
  time?: string;
  battery?: number;
  showCallIndicator?: boolean;
  useRealTime?: boolean;
}

export function StatusBar({ time, battery = 45, showCallIndicator = false, useRealTime = false }: StatusBarProps) {
  const [currentTime, setCurrentTime] = useState('17:00');

  useEffect(() => {
    if (useRealTime) {
      const updateTime = () => {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        setCurrentTime(`${hours}:${minutes}`);
      };

      updateTime();
      const interval = setInterval(updateTime, 1000);

      return () => clearInterval(interval);
    } else if (time) {
      setCurrentTime(time);
    }
  }, [useRealTime, time]);

  const displayTime = time || currentTime;

  return (
    <div className="flex items-center justify-between px-6 pt-3 pb-2">
      <div className="flex items-center gap-2">
        {showCallIndicator && (
          <div className="bg-green-500 text-white text-xs px-3 py-1 rounded-full">
            {displayTime}
          </div>
        )}
        {!showCallIndicator && (
          <span className="text-base">{displayTime}</span>
        )}
      </div>
      <div className="flex items-center gap-1">
        <Signal size={18} />
        <span className="text-sm">5G</span>
        <div className="flex items-center gap-1 bg-green-500 text-white px-1.5 py-0.5 rounded text-xs ml-1">
          <Battery size={16} />
          <span>{battery}%</span>
        </div>
      </div>
    </div>
  );
}
