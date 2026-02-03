import { useState } from 'react';
import { StatusBar } from '@/app/components/StatusBar';
import { BottomNav } from '@/app/components/BottomNav';
import { TutorSelectionScreen } from '@/app/components/screens/TutorSelectionScreen';
import { ScheduleScreen } from '@/app/components/screens/ScheduleScreen';
import { NameInputScreen } from '@/app/components/screens/NameInputScreen';
import { CurriculumScreen } from '@/app/components/screens/CurriculumScreen';
import { CallSettingsScreen } from '@/app/components/screens/CallSettingsScreen';
import { MainCallScreen } from '@/app/components/screens/MainCallScreen';
import { IncomingCallScreen } from '@/app/components/screens/IncomingCallScreen';
import { CallInProgressScreen } from '@/app/components/screens/CallInProgressScreen';
import { CallCompleteScreen } from '@/app/components/screens/CallCompleteScreen';

export default function App() {
  const [activeTab, setActiveTab] = useState('call');
  const [currentScreen, setCurrentScreen] = useState('main'); // main, settings, tutor, schedule, name, curriculum, incoming, in-progress, complete
  const [settings, setSettings] = useState({
    tutor: 'Gwen',
    difficulty: 'Intermediate',
    speed: '보통',
    duration: '5분',
    firstName: 'yeongjae',
    lastName: 'Kim',
    curriculums: [
      '일상과 취미',
      '음식과 요리',
      '직장과 커리어',
      '사회와 가치관',
      '운동과 스포츠',
      '드라마와 영화',
      '기후, 환경, 자연',
    ],
  });

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'call') {
      // Check if we're in settings view, switch between main and settings
      if (currentScreen === 'settings') {
        setCurrentScreen('main');
      } else if (currentScreen === 'main') {
        // Already on main, do nothing
      } else {
        setCurrentScreen('main');
      }
    }
  };

  const handleTutorComplete = (data: any) => {
    setSettings((prev) => ({ ...prev, ...data }));
    setCurrentScreen('settings');
  };

  const handleNameComplete = (firstName: string, lastName: string) => {
    setSettings((prev) => ({ ...prev, firstName, lastName }));
    setCurrentScreen('settings');
  };

  const handleCurriculumComplete = (selected: string[]) => {
    setSettings((prev) => ({ ...prev, curriculums: selected }));
    setCurrentScreen('settings');
  };

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen);
  };

  const handleStartCall = () => {
    setCurrentScreen('incoming');
  };

  const handleAcceptCall = () => {
    setCurrentScreen('in-progress');
  };

  const handleRejectCall = () => {
    setCurrentScreen('main');
  };

  const handleEndCall = () => {
    setCurrentScreen('complete');
  };

  const handleCloseComplete = () => {
    setCurrentScreen('main');
  };

  const handleRequestAnalysis = () => {
    // Show analysis request confirmation
    alert('AI 분석을 요청했습니다.');
    setCurrentScreen('main');
  };

  // Render different screens based on currentScreen state
  const renderScreen = () => {
    switch (currentScreen) {
      case 'tutor':
        return (
          <TutorSelectionScreen
            onClose={() => setCurrentScreen('settings')}
            onComplete={handleTutorComplete}
          />
        );
      case 'schedule':
        return <ScheduleScreen onClose={() => setCurrentScreen('settings')} />;
      case 'name':
        return (
          <NameInputScreen
            onClose={() => setCurrentScreen('settings')}
            onComplete={handleNameComplete}
          />
        );
      case 'curriculum':
        return (
          <CurriculumScreen
            onClose={() => setCurrentScreen('settings')}
            onComplete={handleCurriculumComplete}
          />
        );
      case 'settings':
        return (
          <CallSettingsScreen
            settings={settings}
            onNavigate={handleNavigate}
            onNavigateToMain={() => setCurrentScreen('main')}
          />
        );
      case 'incoming':
        return (
          <IncomingCallScreen
            tutorName={settings.tutor}
            onAccept={handleAcceptCall}
            onReject={handleRejectCall}
          />
        );
      case 'in-progress':
        return (
          <CallInProgressScreen
            tutorName={settings.tutor}
            onEndCall={handleEndCall}
          />
        );
      case 'complete':
        return (
          <CallCompleteScreen
            onClose={handleCloseComplete}
            onRequestAnalysis={handleRequestAnalysis}
          />
        );
      case 'main':
      default:
        return (
          <MainCallScreen
            tutorName={settings.tutor}
            onStartCall={handleStartCall}
            onNavigateToSettings={() => setCurrentScreen('settings')}
          />
        );
    }
  };

  // Don't show StatusBar and BottomNav for certain full-screen states
  const isFullScreen = ['incoming', 'in-progress', 'complete'].includes(currentScreen);

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <div className="max-w-lg mx-auto relative min-h-screen flex flex-col">
        {!isFullScreen && currentScreen !== 'tutor' && currentScreen !== 'schedule' && 
         currentScreen !== 'name' && currentScreen !== 'curriculum' && currentScreen !== 'settings' && (
          <StatusBar useRealTime />
        )}
        
        <div className="flex-1 overflow-auto">
          {renderScreen()}
        </div>
        
        {!isFullScreen && (
          <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
        )}
      </div>
    </div>
  );
}
