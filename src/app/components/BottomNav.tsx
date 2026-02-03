import { Home, Monitor, MessageSquare, Phone, BarChart3, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'home', icon: Home, label: '홈' },
    { id: 'study', icon: Monitor, label: '1:1 수업' },
    { id: 'tutor', icon: MessageSquare, label: 'AI 튜터' },
    { id: 'call', icon: Phone, label: 'AI 전화' },
    { id: 'stats', icon: BarChart3, label: '성취' },
    { id: 'profile', icon: User, label: '마이링글' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 safe-area-bottom">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="flex flex-col items-center gap-1 py-1 px-3"
            >
              <Icon 
                size={24} 
                className={isActive ? 'text-purple-600' : 'text-gray-400'}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={`text-xs ${isActive ? 'text-purple-600' : 'text-gray-400'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
