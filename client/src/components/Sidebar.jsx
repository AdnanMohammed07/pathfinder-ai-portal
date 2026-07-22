import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { HiHome, HiSparkles, HiMap, HiAcademicCap, HiStar, HiLogout, HiFire, HiX } from 'react-icons/hi';
import { FaTrophy, FaRocket } from 'react-icons/fa';

const navItems = [
  { to: '/dashboard', icon: <HiHome />, label: 'Dashboard' },
  { to: '/analysis', icon: <HiSparkles />, label: 'Career Analysis' },
  { to: '/roadmap', icon: <HiMap />, label: 'My Roadmap' },
  { to: '/achievements', icon: <FaTrophy />, label: 'Achievements' },
  { to: '/certificate', icon: <HiAcademicCap />, label: 'Certificates' },
];

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      <aside 
        className={`fixed left-0 top-0 h-screen w-64 bg-dark-900/90 md:bg-dark-900/80 backdrop-blur-xl border-r border-dark-700/50 flex flex-col z-50 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Logo & Close Button */}
        <div className="px-6 h-16 flex items-center justify-between border-b border-dark-700/30">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-violet flex items-center justify-center mr-2">
              <FaRocket className="text-white text-sm" />
            </div>
            <span className="text-lg font-bold text-white">PathFinder<span className="gradient-text">AI</span></span>
          </div>
          <button 
            onClick={onClose}
            className="md:hidden text-dark-300 hover:text-white"
          >
            <HiX className="text-2xl" />
          </button>
        </div>

      {/* User */}
      <div className="px-6 py-5 border-b border-dark-700/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-violet flex items-center justify-center text-white font-bold text-sm">
            {user?.avatar || user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-medium text-sm truncate">{user?.name}</p>
            <p className="text-dark-500 text-xs truncate">{user?.email}</p>
          </div>
        </div>
        {user?.streak?.current > 0 && (
          <div className="flex items-center gap-1.5 mt-3 text-accent-amber text-xs">
            <HiFire />
            <span>{user.streak.current}-day streak</span>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-primary-500/15 text-primary-300 border border-primary-500/20'
                  : 'text-dark-400 hover:text-white hover:bg-dark-800/50'
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-dark-700/30">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-dark-400 hover:text-rose-400 hover:bg-rose-500/10 w-full transition-all duration-200"
        >
          <HiLogout className="text-lg" />
          Sign Out
        </button>
      </div>
      </aside>
    </>
  );
}
