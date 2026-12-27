import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, Sparkles, User, ArrowLeft } from 'lucide-react';
import Logo from '../components/layout/Logo';
import Button from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useApp } from '../context/AppContext';
import { GENRES } from '../data/mockData';

export default function AuthPage({ mode = 'login' }) {
  const isRegister = mode === 'register';
  const { login, register } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [selectedGenres, setSelectedGenres] = useState(['Fiksi Sejarah', 'Pengembangan Diri']);
  const [errors, setErrors] = useState({});

  const toggleGenre = (g) => {
    setSelectedGenres((prev) =>
      prev.includes(g) ? prev.filter((item) => item !== g) : [...prev, g]
    );
  };

  const validate = () => {
    const next = {};
    if (isRegister && name.trim().length < 2) {
      next.name = 'Nama lengkap minimal 2 karakter.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Masukkan alamat email yang valid.';
    }
    if (password.length < 6) {
      next.password = 'Kata sandi minimal 6 karakter.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (isRegister) {
      register({ name, email, favoriteGenres: selectedGenres });
    } else {
      login({ email });
    }
    navigate('/feed');
  };

  const handleDemoLogin = () => {
    login({ email: 'rania@tautbaca.id', name: 'Rania Kartika' });
    navigate('/feed');
  };

  return (
    <div className="min-h-screen bg-cream-50 flex flex-col lg:flex-row">
      {/* Left Editorial Column */}
      <div className="hidden lg:flex lg:w-1/2 bg-brown-900 text-cream-50 p-12 flex-col justify-between relative overflow-hidden">
        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-cream-300 hover:text-cream-50 text-sm mb-10">
            <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
          </Link>
          <Logo to="/" />
        </div>

        <div className="relative z-10 max-w-md space-y-5 my-auto">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-200">
            Catatan Pembaca
          </p>
          <blockquote className="font-serif text-3xl leading-snug italic text-cream-50">
            “Buku yang bagus selalu terasa dua kali lebih hangat ketika ada teman yang ikut
            menggarisbawahi kalimat yang sama.”
          </blockquote>
          <p className="text-sm text-cream-300">
            Terhubung dengan ribuan pembaca Indonesia untuk berbagi ulasan, membaca bareng, dan
            menjaga ritme harian.
          </p>
        </div>

        <div className="relative z-10 text-xs text-cream-400">
          TautBaca · Sienna & Parchment Edition
        </div>

        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-orange-500/20 blur-3xl pointer-events-none"
        />
      </div>

      {/* Right Form Column */}
      <div className="flex-1 flex flex-col justify-center px-5 py-10 sm:px-10 lg:px-16">
        <div className="w-full max-w-md mx-auto space-y-6">
          <div className="lg:hidden flex items-center justify-between mb-2">
            <Logo to="/" size="sm" />
            <Link to="/" className="text-xs font-semibold text-brown-600 hover:text-orange-600">
              Beranda
            </Link>
          </div>

          <div>
            <h1 className="font-serif text-3xl font-bold text-brown-900">
              {isRegister ? 'Mulai Petualangan Baca' : 'Selamat Datang Kembali'}
            </h1>
            <p className="text-sm text-brown-500 mt-1.5">
              {isRegister
                ? 'Buat akun gratis untuk terhubung dengan teman baca & menyimpan progresmu.'
                : 'Masuk untuk melanjutkan feed, obrolan, dan shared streak bersama temanmu.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="bg-white border border-cream-300 rounded-3xl p-6 shadow-paper space-y-4">
            {isRegister && (
              <Input
                label="Nama Lengkap"
                placeholder="Contoh: Rania Kartika"
                leftIcon={<User className="w-4 h-4" />}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                }}
                error={errors.name}
              />
            )}

            <Input
              label="Alamat Email"
              type="email"
              placeholder="nama@email.com"
              leftIcon={<Mail className="w-4 h-4" />}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((p) => ({ ...p, email: '' }));
              }}
              error={errors.email}
            />

            <Input
              label="Kata Sandi"
              type={showPass ? 'text' : 'password'}
              placeholder="Minimal 6 karakter"
              leftIcon={<Lock className="w-4 h-4" />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label="Tampilkan kata sandi"
                  className="text-brown-400 hover:text-brown-700"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((p) => ({ ...p, password: '' }));
              }}
              error={errors.password}
              helperText={!errors.password ? 'Gunakan minimal 6 karakter.' : undefined}
            />

            {isRegister && (
              <div>
                <p className="text-xs font-semibold text-brown-700 mb-2">
                  Pilih Genre Favoritmu
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {GENRES.filter((g) => g !== 'Semua').map((g) => {
                    const active = selectedGenres.includes(g);
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => toggleGenre(g)}
                        className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                          active
                            ? 'bg-orange-500 text-cream-50 border-orange-500'
                            : 'bg-cream-100 text-brown-700 border-cream-300 hover:bg-cream-200'
                        }`}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <Button type="submit" variant="primary" size="lg" fullWidth className="mt-2">
              {isRegister ? 'Daftar Gratis' : 'Masuk ke TautBaca'}
            </Button>

            <div className="relative flex items-center py-1">
              <div className="flex-1 border-t border-cream-200" />
              <span className="px-3 text-[11px] font-semibold uppercase tracking-wider text-brown-400">
                atau
              </span>
              <div className="flex-1 border-t border-cream-200" />
            </div>

            <Button
              type="button"
              variant="outline"
              size="md"
              fullWidth
              leftIcon={<Sparkles className="w-4 h-4 text-orange-500" />}
              onClick={handleDemoLogin}
            >
              Masuk Cepat Akun Demo (Rania)
            </Button>
          </form>

          <p className="text-center text-sm text-brown-600">
            {isRegister ? (
              <>
                Sudah punya akun?{' '}
                <Link to="/login" className="font-semibold text-orange-600 hover:underline">
                  Masuk di sini
                </Link>
              </>
            ) : (
              <>
                Belum punya akun?{' '}
                <Link to="/register" className="font-semibold text-orange-600 hover:underline">
                  Daftar gratis
                </Link>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
