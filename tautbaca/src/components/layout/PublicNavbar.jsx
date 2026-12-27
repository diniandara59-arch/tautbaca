import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import Button from '../ui/Button';
import { useApp } from '../../context/AppContext';

const NAV_ITEMS = [
  { label: 'Beranda', to: '/' },
  { label: 'Jelajahi Koleksi', to: '/explore' },
  { label: 'Matching Teman', to: '/matching' },
  { label: 'Baca Bareng', to: '/read-together' },
  { label: 'Komunitas', to: '/community' },
];

export default function PublicNavbar() {
  const { isAuthenticated, user } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-cream-50/90 backdrop-blur-md border-b border-cream-300/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Logo to={isAuthenticated ? '/feed' : '/'} />

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-orange-50 text-orange-700'
                    : 'text-brown-700 hover:bg-cream-200 hover:text-brown-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden sm:flex items-center gap-2.5">
          {isAuthenticated ? (
            <Button variant="primary" size="md" onClick={() => navigate('/feed')}>
              Buka Feed · {user.name.split(' ')[0]}
            </Button>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="md">
                  Masuk
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="primary" size="md">
                  Daftar Gratis
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          className="lg:hidden w-10 h-10 rounded-xl inline-flex items-center justify-center text-brown-800 hover:bg-cream-200 transition-colors"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-cream-300 bg-cream-50 px-4 pt-3 pb-5 space-y-1 animate-fade-up">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                  isActive
                    ? 'bg-orange-50 text-orange-700'
                    : 'text-brown-700 hover:bg-cream-200'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 mt-3 border-t border-cream-200 flex flex-col gap-2">
            {isAuthenticated ? (
              <Button fullWidth onClick={() => { setMenuOpen(false); navigate('/feed'); }}>
                Buka Social Feed
              </Button>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)}>
                  <Button variant="outline" fullWidth>
                    Masuk
                  </Button>
                </Link>
                <Link to="/register" onClick={() => setMenuOpen(false)}>
                  <Button variant="primary" fullWidth>
                    Daftar Gratis
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
