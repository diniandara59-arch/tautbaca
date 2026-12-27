import React, { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';
import AuthPage from './pages/AuthPage.jsx';
import FeedPage from './pages/FeedPage.jsx';
import ExplorePage from './pages/ExplorePage.jsx';
import MatchingPage from './pages/MatchingPage.jsx';
import ChatPage from './pages/ChatPage.jsx';
import ReadTogetherPage from './pages/ReadTogetherPage.jsx';
import CommunityPage from './pages/CommunityPage.jsx';
import StreakPage from './pages/StreakPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import AuthPromptModal from './components/layout/AuthPromptModal.jsx';
import Toast from './components/ui/Toast.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="/feed" element={<FeedPage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/matching" element={<MatchingPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/read-together" element={<ReadTogetherPage />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/streak" element={<StreakPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <AuthPromptModal />
      <Toast />
    </>
  );
}
