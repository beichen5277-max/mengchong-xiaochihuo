import { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProfileProvider, LayoutProvider, useProfileContext } from '@/app/contexts';
import { ProfileScreen } from '@/features/profile/ProfileScreen';
import { HomeScreen } from '@/features/lesson/HomeScreen';
import { LessonScreen } from '@/features/lesson/LessonScreen';
import { GameScreen } from '@/features/game/GameScreen';
import { ShooterGame } from '@/features/game/ShooterGame';
import type { LayoutId } from '@/types';

function AppRoutes() {
  const { activeProfile } = useProfileContext();
  const [layoutId, setLayoutId] = useState<LayoutId>(
    activeProfile?.preferredLayout ?? 'en'
  );

  return (
    <LayoutProvider layoutId={layoutId} setLayoutId={setLayoutId}>
      <Routes>
        <Route path="/" element={activeProfile ? <Navigate to="/home" replace /> : <ProfileScreen />} />
        <Route path="/home" element={activeProfile ? <HomeScreen /> : <Navigate to="/" replace />} />
        <Route path="/lesson/:lessonId" element={activeProfile ? <LessonScreen /> : <Navigate to="/" replace />} />
        <Route path="/game" element={activeProfile ? <GameScreen /> : <Navigate to="/" replace />} />
        <Route path="/game/shooter" element={activeProfile ? <ShooterGame /> : <Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </LayoutProvider>
  );
}

export function App() {
  return (
    <HashRouter>
      <ProfileProvider>
        <AppRoutes />
      </ProfileProvider>
    </HashRouter>
  );
}
