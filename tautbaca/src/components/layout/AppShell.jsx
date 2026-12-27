import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  Home,
  Compass,
  Users,
  MessageCircle,
  BookOpen,
  MessagesSquare,
  Flame,
  User,
  LogOut,
  PlusSquare,
  LogIn,
} from 'lucide-react';
import Logo from './Logo';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';
import { useApp } from '../../context/AppContext';

const SIDEBAR_ITEMS = [
  { label: 'Beranda', to: '/feed', icon: Home },
  { label: 'Jelajahi Koleksi', to: '/explore', icon: Compass },
  { label: 'Matching Teman', to: '/matching', icon: Users },
  { label: 'Pesan', to: '/chat', icon: MessageCircle },
  { label: 'Baca Bareng', to: '/read-together', icon: BookOpen },
  { label: 'Komunitas', to: '/community', icon: MessagesSquare },
  { label: 'Streak', to: '/streak', icon: Flame },
  { label: 'Profil', to: '/profile', icon: User },
];

const MOBILE_TABS = [
  { label: 'Feed', to: '/feed', icon: Home },
  { label: 'Koleksi', to: '/explore', icon: Compass },
  { label: 'Match', to: '/matching', icon: Users },
  { label: 'Bareng', to: '/read-together', icon: BookOpen },
  { label: 'Streak', to: '/streak', icon: Flame },
];

export default function AppShell({ children, onOpenCreatePost }) {
  const { isAuthenticated, user, individualStreak, logout, matchedIds, requireAuth } = useApp();
  const navigate = useNavigate();

  const handleCreateClick = () => {
    if (!requireAuth('Masuk untuk membuat postingan atau membagikan kutipan baru.')) return;
    if (onOpenCreatePost) {
      onOpenCreatePost();
    } else {
      navigate('/feed?compose=1');
    }
  };

  return (
    <div className="min-h-screen bg-cream-50 flex">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 xl:w-72 lg:fixed lg:inset-y-0 lg:left-0 bg-cream-100/75 border-r border-cream-300 px-4 py-6 z-30">
        <div className="px-2 mb-6">
          <Logo to={isAuthenticated ? '/feed' : '/'} />
          <p className="text-[11px] font-medium text-brown-500 mt-1.5 pl-0.5">
            Ruang tenang untuk pembaca & teman literasi
          </p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto" aria-label="Menu aplikasi">
          {SIDEBAR_ITEMS.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-orange-50 text-orange-700 border border-orange-200/80 font-semibold shadow-sm'
                    : 'text-brown-700 border border-transparent hover:bg-cream-200/80 hover:text-brown-900'
                }`
              }
            >
              <span className="flex items-center gap-3">
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span>{label}</span>
              </span>
              {to === '/chat' && isAuthenticated && matchedIds.length > 0 && (
                <span className="text-[11px] font-bold bg-orange-500 text-cream-50 px-1.5 py-0.5 rounded-full leading-none">
                  {matchedIds.length}
                </span>
              )}
              {to === '/streak' && isAuthenticated && (
                <span className="text-[11px] font-bold text-orange-600 bg-orange-100 px-1.5 py-0.5 rounded-full leading-none">
                  {individualStreak}h
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-4 space-y-3 pt-4 border-t border-cream-300">
          <Button
            variant="primary"
            fullWidth
            leftIcon={<PlusSquare className="w-4 h-4" />}
            onClick={handleCreateClick}
          >
            Buat Postingan
          </Button>

          {isAuthenticated ? (
            <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white border border-cream-300">
              <Link to="/profile" className="flex items-center gap-2.5 min-w-0">
                <Avatar
                  initials={user.initials}
                  name={user.name}
                  color={user.avatarColor}
                  size="sm"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-brown-900 truncate">{user.name}</p>
                  <p className="text-[11px] text-brown-500 truncate">@{user.handle}</p>
                </div>
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                title="Keluar"
                className="p-2 rounded-lg text-brown-500 hover:bg-cream-200 hover:text-semantic-error transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-white border border-cream-300 space-y-2">
              <p className="text-xs text-brown-600 leading-snug">
                Kamu sedang menjelajah sebagai tamu. Masuk untuk berinteraksi!
              </p>
              <Link to="/login" className="block">
                <Button variant="secondary" size="sm" fullWidth leftIcon={<LogIn className="w-3.5 h-3.5" />}>
                  Masuk / Daftar
                </Button>
              </Link>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 xl:pl-72 flex flex-col min-h-screen w-full">
        {/* Mobile Top Bar */}
        <header className="lg:hidden sticky top-0 z-30 h-14 bg-cream-50/95 backdrop-blur-md border-b border-cream-300 px-4 flex items-center justify-between gap-3">
          <Logo to={isAuthenticated ? '/feed' : '/'} size="sm" />
          <div className="flex items-center gap-2">
            <Link
              to="/chat"
              aria-label="Pesan"
              className="w-9 h-9 rounded-xl inline-flex items-center justify-center text-brown-700 hover:bg-cream-200 relative"
            >
              <MessageCircle className="w-5 h-5" />
              {isAuthenticated && matchedIds.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-orange-500" />
              )}
            </Link>
            <Link
              to="/community"
              aria-label="Komunitas"
              className="w-9 h-9 rounded-xl inline-flex items-center justify-center text-brown-700 hover:bg-cream-200"
            >
              <MessagesSquare className="w-5 h-5" />
            </Link>
            {isAuthenticated ? (
              <Link to="/profile" aria-label="Profil">
                <Avatar
                  initials={user.initials}
                  name={user.name}
                  color={user.avatarColor}
                  size="xs"
                />
              </Link>
            ) : (
              <Link to="/login">
                <Button variant="primary" size="sm">
                  Masuk
                </Button>
              </Link>
            )}
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 pb-24 lg:pb-10">{children}</main>

        {/* Mobile Bottom Tab Bar */}
        <nav
          aria-label="Navigasi bawah"
          className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-cream-50/95 backdrop-blur-md border-t border-cream-300 px-2 pt-1.5 pb-2 flex items-center justify-around"
        >
          {MOBILE_TABS.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 rounded-xl text-[11px] font-medium transition-colors min-w-[58px] ${
                  isActive ? 'text-orange-600 bg-orange-50 font-semibold' : 'text-brown-500'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
