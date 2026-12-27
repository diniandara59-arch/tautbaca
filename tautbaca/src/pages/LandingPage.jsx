import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Flame,
  Heart,
  MessageCircle,
  ShieldAlert,
  Sparkles,
  Star,
  Users,
  CheckCircle2,
  Bookmark,
} from 'lucide-react';
import PublicNavbar from '../components/layout/PublicNavbar';
import Logo from '../components/layout/Logo';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import BookCover from '../components/ui/BookCover';
import BookDetailModal from '../components/BookDetailModal';
import { useApp } from '../context/AppContext';
import { TESTIMONIALS } from '../data/mockData';

export default function LandingPage() {
  const { books, readers, isAuthenticated } = useApp();
  const [selectedBook, setSelectedBook] = useState(null);
  const navigate = useNavigate();

  const featuredBooks = books.slice(0, 6);
  const sampleBook = books[0]; // Laut Bercerita
  const sampleAtomic = books[1]; // Atomic Habits

  return (
    <div className="min-h-screen bg-cream-50 flex flex-col">
      <PublicNavbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-cream-300/70 bg-parchment-dots">
        <div className="absolute inset-0 bg-gradient-to-b from-cream-50/40 via-cream-50/85 to-cream-50 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6 animate-fade-up">
              <Badge tone="orange" icon={<Sparkles className="w-3.5 h-3.5" />}>
                Jejaring Sosial Literasi Indonesia
              </Badge>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.12] text-brown-900">
                Membaca tak lagi sunyi saat{' '}
                <span className="text-orange-500 italic">setiap halaman</span> saling bertaut.
              </h1>

              <p className="text-base sm:text-lg text-brown-600 max-w-2xl leading-relaxed">
                <strong>TautBaca</strong> adalah ruang hangat untuk berbagi kutipan, menemukan teman
                baca sefrekuensi, membaca bareng tanpa terburu-buru, dan menjaga{' '}
                <span className="font-semibold text-brown-800">Shared Streak</span> bersama. Bukan
                toko buku, melainkan komunitas pembaca.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  onClick={() => navigate(isAuthenticated ? '/feed' : '/register')}
                >
                  {isAuthenticated ? 'Masuk ke Social Feed' : 'Daftar Gratis'}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/feed')}
                >
                  Lihat Feed Publik
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-brown-600">
                <div className="flex -space-x-2.5">
                  {readers.slice(0, 4).map((r) => (
                    <Avatar
                      key={r.id}
                      initials={r.initials}
                      color={r.avatarColor}
                      size="sm"
                      className="ring-2 ring-cream-50"
                    />
                  ))}
                </div>
                <p>
                  <strong className="text-brown-900">12.400+</strong> pembaca aktif berbagi catatan
                  & baca bareng setiap pekan.
                </p>
              </div>
            </div>

            {/* Hero Editorial Preview Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md space-y-4">
                {/* Main Quote Post Card */}
                <div className="bg-white border border-cream-300 rounded-3xl p-5 shadow-paper-md space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar initials="JP" color="#486074" size="sm" />
                      <div>
                        <p className="text-sm font-bold text-brown-900 leading-tight">Juna Pratama</p>
                        <p className="text-xs text-brown-500">Sedang membaca · Fiksi Sejarah</p>
                      </div>
                    </div>
                    <Badge tone="neutral" size="xs">18m lalu</Badge>
                  </div>

                  <blockquote className="quote-block text-sm">
                    {sampleBook.highlight}
                  </blockquote>

                  <div className="flex items-center gap-3 p-3 rounded-2xl bg-cream-100 border border-cream-200">
                    <BookCover book={sampleBook} size="xs" />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-sm font-semibold text-brown-900 truncate">
                        {sampleBook.title}
                      </p>
                      <p className="text-xs text-brown-500 truncate">{sampleBook.author}</p>
                    </div>
                    <Badge tone="orange" size="xs">Hlm 240</Badge>
                  </div>

                  <div className="flex items-center justify-between pt-1 text-xs font-medium text-brown-500">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex items-center gap-1.5 text-orange-600">
                        <Heart className="w-4 h-4 fill-orange-500 text-orange-500" /> 48
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MessageCircle className="w-4 h-4" /> 12
                      </span>
                    </div>
                    <Bookmark className="w-4 h-4 text-brown-600" />
                  </div>
                </div>

                {/* Floating Shared Streak Mini Card */}
                <div className="bg-brown-900 text-cream-50 rounded-2xl p-4 shadow-paper-lg flex items-center justify-between gap-4 sm:-ml-6">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-orange-500 inline-flex items-center justify-center shrink-0">
                      <Flame className="w-6 h-6 text-cream-50" />
                    </div>
                    <div>
                      <p className="text-xs text-cream-300 font-medium">Shared Streak Aktif</p>
                      <p className="font-serif text-lg font-bold">
                        8 Hari Berturut-turut
                      </p>
                    </div>
                  </div>
                  <div className="flex -space-x-2">
                    <Avatar initials="RK" color="#B85426" size="xs" className="ring-2 ring-brown-900" />
                    <Avatar initials="JP" color="#486074" size="xs" className="ring-2 ring-brown-900" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange-600 mb-2">
            Kenapa TautBaca Berbeda
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brown-900">
            Dibuat khusus untuk ritme membaca yang manusiawi.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: MessageCircle,
              title: 'Social Feed Literasi',
              desc: 'Bagikan kutipan favorit, refleksi bab, dan ulasan ringkas dalam feed tenang tanpa iklan berisik.',
              to: '/feed',
            },
            {
              icon: Users,
              title: 'Matching Teman Baca',
              desc: 'Temukan pembaca lain dengan selera genre, judul buku, dan target harian yang serasi.',
              to: '/matching',
            },
            {
              icon: BookOpen,
              title: 'Baca Bareng Asinkron',
              desc: 'Tak perlu jadwal video call. Baca di waktumu sendiri, saling tukar catatan & pantau progres berdua.',
              to: '/read-together',
            },
            {
              icon: ShieldAlert,
              title: 'Diskusi Aman Spoiler',
              desc: 'Teks bocoran alur otomatis terblur dengan tombol Spoiler Warning agar pengalaman membaca tetap utuh.',
              to: '/community',
            },
          ].map(({ icon: Icon, title, desc, to }) => (
            <Link
              key={title}
              to={to}
              className="group bg-cream-100 hover:bg-white border border-cream-300 hover:border-cream-400 rounded-2xl p-6 transition-all duration-200 hover:shadow-paper flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-orange-50 border border-orange-200 text-orange-600 inline-flex items-center justify-center mb-4 group-hover:bg-orange-500 group-hover:text-cream-50 group-hover:border-orange-500 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-brown-900 mb-2">{title}</h3>
                <p className="text-sm text-brown-600 leading-relaxed">{desc}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 mt-5">
                Jelajahi <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* MATCHING PREVIEW */}
      <section className="py-16 bg-cream-100 border-y border-cream-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <Badge tone="info" icon={<Users className="w-3.5 h-3.5" />}>
              Matching Teman Baca
            </Badge>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brown-900">
              Temukan partner diskusi yang benar-benar nyambung.
            </h2>
            <p className="text-sm sm:text-base text-brown-600 leading-relaxed">
              Geser, sukai, dan cocokkan diri dengan sesama pembaca berdasarkan genre favorit,
              kecepatan baca, serta buku yang sedang ditekuni. Begitu match, kalian bisa langsung
              mengobrol dan mulai sesi Baca Bareng!
            </p>
            <ul className="space-y-2.5 text-sm text-brown-700">
              {[
                'Persentase kecocokan genre & judul buku',
                'Informasi ritme baca harian (pagi, sore, malam)',
                'Langsung terhubung ke ruang Chat & Baca Bareng',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-semantic-success shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <Button
              variant="primary"
              size="md"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => navigate('/matching')}
            >
              Coba Matching Teman
            </Button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {readers.slice(0, 2).map((reader) => {
              const currentBook = books.find((b) => b.id === reader.currentBookId);
              return (
                <div
                  key={reader.id}
                  className="bg-white border border-cream-300 rounded-3xl p-5 shadow-paper space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar initials={reader.initials} color={reader.avatarColor} size="md" />
                      <div>
                        <p className="font-serif font-semibold text-brown-900">
                          {reader.name}, {reader.age}
                        </p>
                        <p className="text-xs text-brown-500">{reader.city}</p>
                      </div>
                    </div>
                    <Badge tone="success" size="xs">
                      {reader.compatibility}% Cocok
                    </Badge>
                  </div>
                  <p className="text-xs text-brown-600 leading-relaxed line-clamp-3">
                    {reader.bio}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {reader.favoriteGenres.map((g) => (
                      <Badge key={g} tone="neutral" size="xs">
                        {g}
                      </Badge>
                    ))}
                  </div>
                  {currentBook && (
                    <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-cream-50 border border-cream-200">
                      <BookCover book={currentBook} size="xs" />
                      <div className="min-w-0">
                        <p className="text-[11px] text-brown-500">Sedang membaca</p>
                        <p className="font-serif text-xs font-semibold text-brown-900 truncate">
                          {currentBook.title}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SHARED STREAK & READ TOGETHER */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-brown-900 text-cream-50 rounded-[2rem] p-7 sm:p-10 lg:p-12 overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-200 text-xs font-semibold">
                <Flame className="w-3.5 h-3.5" /> Shared Streak & Baca Bareng
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-cream-50 leading-tight">
                Bangun kebiasaan baca konsisten karena ada yang menunggu.
              </h2>
              <p className="text-sm sm:text-base text-cream-200/90 leading-relaxed">
                Setiap kali kamu dan teman bacamu sama-sama memenuhi target halaman harian,{' '}
                <strong className="text-cream-50">Shared Streak</strong> akan bertambah otomatis.
                Tinggalkan catatan tepi dan highlight untuk ditemukan temanmu saat ia sampai di
                halaman yang sama.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button variant="primary" size="md" onClick={() => navigate('/read-together')}>
                  Lihat Baca Bareng
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  className="!bg-transparent !text-cream-50 !border-cream-400/50 hover:!bg-brown-800"
                  onClick={() => navigate('/streak')}
                >
                  Pantau Streak
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-cream-50 text-brown-800 rounded-3xl p-5 sm:p-6 shadow-paper-lg space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <BookCover book={sampleAtomic} size="sm" />
                    <div>
                      <Badge tone="orange" size="xs">Sesi Aktif · Asinkron</Badge>
                      <h3 className="font-serif text-lg font-bold text-brown-900 mt-1">
                        {sampleAtomic.title}
                      </h3>
                      <p className="text-xs text-brown-500">Bersama Nadia Rahma</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-semibold text-brown-500">Shared Streak</p>
                    <p className="font-serif text-2xl font-bold text-orange-600 flex items-center justify-end gap-1">
                      <Flame className="w-5 h-5" /> 12
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-1">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span>Rania (Kamu)</span>
                      <span className="text-brown-500">128 / 356 hlm</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-cream-200 overflow-hidden">
                      <div className="h-full rounded-full bg-orange-500 w-[36%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span>Nadia Rahma</span>
                      <span className="text-brown-500">142 / 356 hlm</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-cream-200 overflow-hidden">
                      <div className="h-full rounded-full bg-semantic-success w-[40%]" />
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-semantic-success-bg border border-semantic-success/20 text-xs text-semantic-success font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Target harianmu tercapai (18/15 hlm). Menunggu 5 halaman lagi dari Nadia!</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RECOMMENDED BOOKS */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange-600 mb-1.5">
              Koleksi Pilihan Komunitas
            </p>
            <h2 className="font-serif text-3xl font-bold text-brown-900">
              Buku yang paling ramai dibahas minggu ini
            </h2>
          </div>
          <Link to="/explore">
            <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Jelajahi Semua Koleksi
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {featuredBooks.map((book) => (
            <button
              key={book.id}
              type="button"
              onClick={() => setSelectedBook(book)}
              className="group text-left bg-cream-100 hover:bg-white border border-cream-300 rounded-2xl p-3 transition-all hover:shadow-paper flex flex-col"
            >
              <div className="mb-3 transform group-hover:-translate-y-1 transition-transform">
                <BookCover book={book} size="fill" />
              </div>
              <p className="font-serif text-sm font-semibold text-brown-900 line-clamp-1">
                {book.title}
              </p>
              <p className="text-xs text-brown-500 truncate">{book.author}</p>
              <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-brown-700">
                <Star className="w-3.5 h-3.5 fill-semantic-warning text-semantic-warning" />
                {book.rating}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 bg-cream-100 border-y border-cream-300 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange-600 mb-2">
              Cerita Pembaca
            </p>
            <h2 className="font-serif text-3xl font-bold text-brown-900">
              Suasana hangat dari mereka yang bertaut lewat buku
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-white border border-cream-300 rounded-2xl p-6 shadow-paper flex flex-col justify-between"
              >
                <p className="font-serif italic text-brown-800 leading-relaxed text-sm sm:text-base">
                  “{t.quote}”
                </p>
                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-cream-200">
                  <Avatar initials={t.initials} color={t.color} size="sm" />
                  <div>
                    <p className="text-sm font-bold text-brown-900">{t.name}</p>
                    <p className="text-xs text-brown-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="py-16 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-orange-50 border border-orange-200 rounded-[2rem] px-6 py-12 sm:px-12 sm:py-14 space-y-5">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brown-900 max-w-xl mx-auto">
            Siap membuka bab baru bersama teman baca barumu?
          </h2>
          <p className="text-sm sm:text-base text-brown-600 max-w-lg mx-auto leading-relaxed">
            Daftar gratis dalam hitungan detik. Tidak ada transaksi jual-beli, murni ruang untuk
            tumbuh dan menikmati setiap halaman.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => navigate('/register')}
            >
              Daftar Gratis Sekarang
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/login')}>
              Sudah Punya Akun? Masuk
            </Button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-cream-300 bg-cream-100 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo size="sm" />
          <p className="text-xs text-brown-500 text-center">
            © 2026 TautBaca · Platform Membaca & Jejaring Sosial Literasi (Bukan Marketplace).
          </p>
          <div className="flex items-center gap-4 text-xs font-medium text-brown-600">
            <Link to="/explore" className="hover:text-orange-600">Koleksi</Link>
            <Link to="/community" className="hover:text-orange-600">Komunitas</Link>
            <Link to="/matching" className="hover:text-orange-600">Matching</Link>
          </div>
        </div>
      </footer>

      <BookDetailModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </div>
  );
}
