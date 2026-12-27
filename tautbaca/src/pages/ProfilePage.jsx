import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Flame,
  LogOut,
  MapPin,
  MessageCircle,
  RotateCcw,
  Save,
  Settings,
  Users,
} from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import BookCover from '../components/ui/BookCover';
import EmptyState from '../components/ui/EmptyState';
import BookDetailModal from '../components/BookDetailModal';
import { Input, Textarea } from '../components/ui/Input';
import { useApp } from '../context/AppContext';
import { GENRES } from '../data/mockData';

const TABS = [
  { id: 'collection', label: 'Koleksi Buku' },
  { id: 'history', label: 'Riwayat Bacaan' },
  { id: 'posts', label: 'Postingan' },
  { id: 'friends', label: 'Teman Match' },
  { id: 'settings', label: 'Pengaturan' },
];

export default function ProfilePage() {
  const {
    isAuthenticated,
    user,
    books,
    readers,
    posts,
    savedBookIds,
    finishedBookIds,
    matchedIds,
    individualStreak,
    longestStreak,
    readTogetherSessions,
    updateProfile,
    resetDemoData,
    logout,
  } = useApp();

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('collection');
  const [selectedBook, setSelectedBook] = useState(null);

  // Settings draft
  const [name, setName] = useState(user.name);
  const [city, setCity] = useState(user.city);
  const [bio, setBio] = useState(user.bio);
  const [dailyTarget, setDailyTarget] = useState(user.dailyTarget);
  const [favGenres, setFavGenres] = useState(user.favoriteGenres || []);

  const savedBooks = useMemo(
    () => books.filter((b) => savedBookIds.includes(b.id)),
    [books, savedBookIds]
  );
  const finishedBooks = useMemo(
    () => books.filter((b) => finishedBookIds.includes(b.id)),
    [books, finishedBookIds]
  );
  const myPosts = useMemo(
    () => posts.filter((p) => p.authorId === user.id || p.authorName === user.name),
    [posts, user]
  );
  const friends = useMemo(
    () => readers.filter((r) => matchedIds.includes(r.id)),
    [readers, matchedIds]
  );
  const topShared = Math.max(0, ...readTogetherSessions.map((s) => s.sharedStreak));

  const toggleFavGenre = (g) => {
    setFavGenres((prev) =>
      prev.includes(g) ? prev.filter((item) => item !== g) : [...prev, g]
    );
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || user.name,
      city: city.trim() || user.city,
      bio: bio.trim(),
      dailyTarget: Math.max(5, Number(dailyTarget) || 20),
      favoriteGenres: favGenres.length > 0 ? favGenres : user.favoriteGenres,
    });
  };

  if (!isAuthenticated) {
    return (
      <AppShell>
        <div className="max-w-xl mx-auto px-4 py-20">
          <EmptyState
            icon={<Users className="w-6 h-6" />}
            title="Masuk untuk melihat profilmu"
            description="Atur genre favorit, simpan koleksi buku, lihat riwayat bacaan, dan pantau pencapaian streak pribadimu."
            actionLabel="Masuk ke Akun"
            onAction={() => navigate('/login')}
          />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Profile Header Card */}
        <section className="bg-white border border-cream-300 rounded-[2rem] p-6 sm:p-8 shadow-paper space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <Avatar
                initials={user.initials}
                name={user.name}
                color={user.avatarColor}
                size="xl"
                ring
              />
              <div className="space-y-1.5">
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-brown-900">
                  {user.name}
                </h1>
                <p className="text-sm text-brown-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span>@{user.handle}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-orange-500" /> {user.city}
                  </span>
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {user.favoriteGenres?.map((g) => (
                    <Badge key={g} tone="orange" size="xs">
                      {g}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Settings className="w-3.5 h-3.5" />}
                onClick={() => setActiveTab('settings')}
              >
                Edit Profil
              </Button>
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<LogOut className="w-3.5 h-3.5" />}
                onClick={() => {
                  logout();
                  navigate('/');
                }}
              >
                Keluar
              </Button>
            </div>
          </div>

          <p className="text-sm text-brown-700 leading-relaxed max-w-2xl">{user.bio}</p>

          {/* Stats Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-cream-200">
            <div className="bg-cream-50 border border-cream-200 rounded-2xl p-3.5">
              <p className="text-[11px] font-medium text-brown-500">Koleksi Buku</p>
              <p className="font-serif text-2xl font-bold text-brown-900">{savedBooks.length}</p>
            </div>
            <div className="bg-cream-50 border border-cream-200 rounded-2xl p-3.5">
              <p className="text-[11px] font-medium text-brown-500">Streak Pribadi</p>
              <p className="font-serif text-2xl font-bold text-orange-600 flex items-center gap-1">
                <Flame className="w-5 h-5" /> {individualStreak}
              </p>
            </div>
            <div className="bg-cream-50 border border-cream-200 rounded-2xl p-3.5">
              <p className="text-[11px] font-medium text-brown-500">Shared Streak</p>
              <p className="font-serif text-2xl font-bold text-semantic-success">{topShared} hr</p>
            </div>
            <div className="bg-cream-50 border border-cream-200 rounded-2xl p-3.5">
              <p className="text-[11px] font-medium text-brown-500">Teman Match</p>
              <p className="font-serif text-2xl font-bold text-brown-900">{friends.length}</p>
            </div>
          </div>

          {/* Achievements */}
          <div className="flex flex-wrap gap-2">
            <Badge tone="success" icon={<Award className="w-3.5 h-3.5" />}>
              Pembaca Konsisten ({longestStreak}h)
            </Badge>
            <Badge tone="orange" icon={<Flame className="w-3.5 h-3.5" />}>
              Partner Baca Bareng Aktif
            </Badge>
            <Badge tone="info" icon={<BookOpen className="w-3.5 h-3.5" />}>
              {finishedBooks.length} Buku Ditamatkan
            </Badge>
          </div>
        </section>

        {/* Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 border-b border-cream-300">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`shrink-0 px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors ${
                activeTab === t.id
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-brown-500 hover:text-brown-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        {activeTab === 'collection' && (
          <div>
            {savedBooks.length === 0 ? (
              <EmptyState
                icon={<BookOpen className="w-6 h-6" />}
                title="Rak koleksimu masih kosong"
                description="Jelajahi katalog buku dan tambahkan judul favorit ke koleksimu."
                actionLabel="Jelajahi Koleksi"
                onAction={() => navigate('/explore')}
              />
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {savedBooks.map((book) => (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => setSelectedBook(book)}
                    className="bg-white border border-cream-300 rounded-2xl p-3 text-left hover:shadow-paper transition-all"
                  >
                    <BookCover book={book} size="fill" className="mb-3" />
                    <p className="font-serif text-sm font-bold text-brown-900 line-clamp-1">
                      {book.title}
                    </p>
                    <p className="text-xs text-brown-500 truncate">{book.author}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <div>
            {finishedBooks.length === 0 ? (
              <EmptyState
                icon={<BookOpen className="w-6 h-6" />}
                title="Belum ada riwayat buku selesai"
                description="Tandai buku yang sudah tamat dari halaman detail buku."
                actionLabel="Buka Koleksi"
                onAction={() => navigate('/explore')}
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {finishedBooks.map((book) => (
                  <div
                    key={book.id}
                    className="bg-white border border-cream-300 rounded-2xl p-4 flex items-center gap-4"
                  >
                    <BookCover book={book} size="sm" />
                    <div className="min-w-0 flex-1 space-y-1">
                      <Badge tone="success" size="xs">Selesai Dibaca</Badge>
                      <p className="font-serif text-base font-bold text-brown-900 truncate">
                        {book.title}
                      </p>
                      <p className="text-xs text-brown-500">{book.author}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'posts' && (
          <div>
            {myPosts.length === 0 ? (
              <EmptyState
                icon={<MessageCircle className="w-6 h-6" />}
                title="Belum ada postingan darimu"
                description="Bagikan kutipan atau refleksi bacaan pertamamu di Social Feed!"
                actionLabel="Buat Postingan"
                onAction={() => navigate('/feed?compose=1')}
              />
            ) : (
              <div className="space-y-4">
                {myPosts.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white border border-cream-300 rounded-2xl p-5 space-y-2.5"
                  >
                    <div className="flex justify-between items-center">
                      <Badge tone="orange" size="xs">{p.genre}</Badge>
                      <span className="text-xs text-brown-400">{p.timeAgo}</span>
                    </div>
                    <p className="text-sm text-brown-800 leading-relaxed">{p.content}</p>
                    {p.quote && <blockquote className="quote-block text-sm">{p.quote}</blockquote>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'friends' && (
          <div>
            {friends.length === 0 ? (
              <EmptyState
                icon={<Users className="w-6 h-6" />}
                title="Belum ada teman match"
                description="Gunakan fitur Matching Teman untuk terhubung dengan pembaca sefrekuensi."
                actionLabel="Mulai Matching"
                onAction={() => navigate('/matching')}
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {friends.map((f) => (
                  <div
                    key={f.id}
                    className="bg-white border border-cream-300 rounded-2xl p-4 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar initials={f.initials} color={f.avatarColor} size="md" />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-brown-900 truncate">{f.name}</p>
                        <p className="text-xs text-brown-500 truncate">
                          {f.city} · {f.compatibility}% cocok
                        </p>
                      </div>
                    </div>
                    <Link to={`/chat?user=${f.id}`}>
                      <Button variant="outline" size="sm">
                        Chat
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white border border-cream-300 rounded-3xl p-6 shadow-paper space-y-5"
          >
            <h2 className="font-serif text-xl font-bold text-brown-900">Pengaturan Akun</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Nama Lengkap"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Input
                label="Kota"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>

            <Textarea
              label="Bio Singkat"
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />

            <Input
              label="Target Baca Harian (halaman)"
              type="number"
              min={5}
              max={200}
              value={dailyTarget}
              onChange={(e) => setDailyTarget(e.target.value)}
              helperText="Digunakan untuk menghitung progres & streak pribadimu."
            />

            <div>
              <p className="text-xs font-semibold text-brown-700 mb-2">Genre Favorit</p>
              <div className="flex flex-wrap gap-2">
                {GENRES.filter((g) => g !== 'Semua').map((g) => {
                  const active = favGenres.includes(g);
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => toggleFavGenre(g)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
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

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-cream-200">
              <Button
                type="button"
                variant="ghost"
                leftIcon={<RotateCcw className="w-4 h-4" />}
                onClick={resetDemoData}
              >
                Reset Data Demo
              </Button>
              <Button type="submit" variant="primary" leftIcon={<Save className="w-4 h-4" />}>
                Simpan Perubahan
              </Button>
            </div>
          </form>
        )}
      </div>

      <BookDetailModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </AppShell>
  );
}
