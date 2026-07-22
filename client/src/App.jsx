import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { useState } from 'react';
import { HiMenu } from 'react-icons/hi';
import { FaRocket } from 'react-icons/fa';
import Sidebar from './components/Sidebar';
import MentorChat from './components/MentorChat';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfileSetupPage from './pages/ProfileSetupPage';
import AnalysisPage from './pages/AnalysisPage';
import DashboardPage from './pages/DashboardPage';
import RoadmapPage from './pages/RoadmapPage';
import AchievementsPage from './pages/AchievementsPage';
import CertificatePage from './pages/CertificatePage';

function ProtectedRoute({ requireProfile = true }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
      </div>
    );
  }
  if (!user) return <Navigate to="/login" />;
  
  if (requireProfile && !user.profileCompleted) {
    return <Navigate to="/profile-setup" />;
  }
  if (!requireProfile && user.profileCompleted) {
    return <Navigate to="/dashboard" />;
  }
  
  return <Outlet />;
}

function PublicRoute() {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
      </div>
    );
  }
  if (user) {
    return user.profileCompleted ? <Navigate to="/dashboard" /> : <Navigate to="/profile-setup" />;
  }
  return <Outlet />;
}

function DashboardLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark-950">
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full z-40 bg-dark-900/80 backdrop-blur-xl border-b border-dark-700/50 px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-violet flex items-center justify-center">
            <FaRocket className="text-white text-sm" />
          </div>
          <span className="text-lg font-bold text-white">PathFinder<span className="gradient-text">AI</span></span>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="p-2 text-dark-300 hover:text-white bg-dark-800 rounded-lg"
        >
          <HiMenu className="text-2xl" />
        </button>
      </div>

      <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
      
      {/* Main Content Area - add top padding on mobile for header */}
      <div className="ml-0 md:ml-64 pt-16 md:pt-0">
        <Outlet />
      </div>
      <MentorChat />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1e293b',
              color: '#f1f5f9',
              border: '1px solid rgba(99, 102, 241, 0.2)',
              borderRadius: '12px',
            },
          }}
        />
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicRoute />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          {/* Protected Routes */}
          <Route element={<ProtectedRoute requireProfile={false} />}>
            <Route path="/profile-setup" element={<ProfileSetupPage />} />
          </Route>
          
          <Route element={<ProtectedRoute requireProfile={true} />}>
            <Route path="/analysis" element={<AnalysisPage />} />
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/roadmap" element={<RoadmapPage />} />
              <Route path="/achievements" element={<AchievementsPage />} />
              <Route path="/certificate" element={<CertificatePage />} />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
