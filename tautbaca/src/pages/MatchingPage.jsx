import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Clock,
  Flame,
  Heart,
  MapPin,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import BookCover from '../components/ui/BookCover';
import Modal from '../components/ui/Modal';
import EmptyState from '../components/ui/EmptyState';
import { useApp } from '../context/AppContext';

export default function MatchingPage() {
  const {
    readers,
    books,
    matchedIds,
    likedCandidateIds,
    skippedCandidateIds,
    likeCandidate,
    skipCandidate,
    resetMatchingDeck,
    user,
  } = useApp();

  const navigate = useNavigate();
  const [matchResult, setMatchResult] = useState(null);

  const candidates = useMemo(
    () =>
      readers.filter(
        (r) => !likedCandidateIds.includes(r.id) && !skippedCandidateIds.includes(r.id)
      ),
    [readers, likedCandidateIds, skippedCandidateIds]
  );

  const matchedFriends = useMemo(
    () => readers.filter((r) => matchedIds.includes(r.id)),
    [readers, matchedIds]
  );

  const currentCandidate = candidates[0];
  const currentBook = currentCandidate
    ? books.find((b) => b.id === currentCandidate.currentBookId)
    : null;

  const handleLike = () => {
    if (!currentCandidate) return;
    const res = likeCandidate(currentCandidate.id);
    if (res?.matched) {
      setMatchResult(res.reader);
    }
  };

  const handleSkip = () => {
    if (!currentCandidate) return;
    skipCandidate(currentCandidate.id);
  };

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange-600">
              Temukan Partner Literasi
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown-900 mt-0.5">
              Matching Teman Baca
            </h1>
            <p className="text-sm text-brown-600 mt-1">
              Cocokkan genre favorit, buku yang sedang dibaca, dan ritme halaman harianmu.
            </p>
          </div>
          <Badge tone="success" icon={<Users className="w-3.5 h-3.5" />}>
            {matchedFriends.length} teman match
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Card Deck */}
          <div className="lg:col-span-7">
            {!currentCandidate ? (
              <EmptyState
                icon={<Sparkles className="w-6 h-6" />}
                title="Semua rekomendasi sudah kamu lihat!"
                description="Kamu telah meninjau semua calon teman baca yang tersedia saat ini. Segarkan daftar untuk melihat kembali profil yang sempat dilewati."
                actionLabel="Muat Ulang Rekomendasi"
                onAction={resetMatchingDeck}
              />
            ) : (
              <div className="bg-white border border-cream-300 rounded-[2rem] shadow-paper-md overflow-hidden animate-fade-up">
                {/* Warm Editorial Header Band */}
                <div className="bg-cream-100 border-b border-cream-300 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Avatar
                      initials={currentCandidate.initials}
                      name={currentCandidate.name}
                      color={currentCandidate.avatarColor}
                      size="xl"
                      ring
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-serif text-2xl font-bold text-brown-900">
                          {currentCandidate.name}, {currentCandidate.age}
                        </h2>
                      </div>
                      <p className="text-sm text-brown-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-orange-500" />
                        {currentCandidate.city}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <Badge tone="success" size="xs" icon={<Sparkles className="w-3 h-3" />}>
                          {currentCandidate.compatibility}% Kecocokan
                        </Badge>
                        <Badge tone="orange" size="xs" icon={<Flame className="w-3 h-3" />}>
                          Streak {currentCandidate.streak} hr
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-brown-400 self-start sm:self-center">
                    {candidates.length} profil tersisa
                  </p>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-7 space-y-5">
                  <div className="p-3.5 rounded-2xl bg-orange-50 border border-orange-200/80 text-xs sm:text-sm text-orange-700 font-medium flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-orange-500" />
                    <span>{currentCandidate.matchReason}</span>
                  </div>

                  <p className="text-sm sm:text-[15px] text-brown-800 leading-relaxed">
                    {currentCandidate.bio}
                  </p>

                  {/* Genres */}
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brown-500 mb-2">
                      Genre Favorit
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {currentCandidate.favoriteGenres.map((g) => (
                        <Badge key={g} tone="neutral">
                          {g}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Reading Habits */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-2xl bg-cream-50 border border-cream-200 flex items-center gap-3">
                      <BookOpen className="w-4 h-4 text-orange-500 shrink-0" />
                      <div>
                        <p className="text-[11px] text-brown-500 font-medium">Ritme Baca</p>
                        <p className="text-xs font-bold text-brown-900">{currentCandidate.pace}</p>
                      </div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-cream-50 border border-cream-200 flex items-center gap-3">
                      <Clock className="w-4 h-4 text-orange-500 shrink-0" />
                      <div>
                        <p className="text-[11px] text-brown-500 font-medium">Waktu Favorit</p>
                        <p className="text-xs font-bold text-brown-900">
                          {currentCandidate.readingTime}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Currently Reading */}
                  {currentBook && (
                    <div className="p-4 rounded-2xl bg-cream-100 border border-cream-300 flex items-center gap-4">
                      <BookCover book={currentBook} size="sm" />
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-orange-600">
                          Sedang Dibaca Sekarang
                        </p>
                        <p className="font-serif text-lg font-bold text-brown-900 truncate">
                          {currentBook.title}
                        </p>
                        <p className="text-xs text-brown-600">{currentBook.author}</p>
                      </div>
                    </div>
                  )}

                  {/* Mutual Books */}
                  {currentCandidate.mutualBooks?.length > 0 && (
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-brown-500 mb-2">
                        Buku yang Sama-sama Disukai
                      </p>
                      <p className="text-xs sm:text-sm font-serif italic text-brown-700">
                        {currentCandidate.mutualBooks.join(' · ')}
                      </p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-cream-200">
                    <Button
                      variant="outline"
                      size="lg"
                      fullWidth
                      leftIcon={<X className="w-5 h-5" />}
                      onClick={handleSkip}
                    >
                      Skip
                    </Button>
                    <Button
                      variant="primary"
                      size="lg"
                      fullWidth
                      leftIcon={<Heart className="w-5 h-5" />}
                      onClick={handleLike}
                    >
                      Like & Match
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Matched Friends List */}
          <aside className="lg:col-span-5 space-y-4">
            <div className="bg-cream-100 border border-cream-300 rounded-3xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-lg font-bold text-brown-900">
                  Teman yang Sudah Match
                </h2>
                {skippedCandidateIds.length > 0 && (
                  <button
                    type="button"
                    onClick={resetMatchingDeck}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 hover:underline"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                )}
              </div>

              {matchedFriends.length === 0 ? (
                <div className="p-5 rounded-2xl bg-white border border-dashed border-cream-400 text-center space-y-2">
                  <p className="font-serif text-sm font-semibold text-brown-900">
                    Belum ada teman match
                  </p>
                  <p className="text-xs text-brown-500">
                    Tekan Like pada profil pembaca yang terasa sefrekuensi untuk mulai mengobrol.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {matchedFriends.map((friend) => {
                    const fBook = books.find((b) => b.id === friend.currentBookId);
                    return (
                      <div
                        key={friend.id}
                        className="bg-white border border-cream-300 rounded-2xl p-3.5 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Avatar
                            initials={friend.initials}
                            color={friend.avatarColor}
                            size="md"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-brown-900 truncate">
                              {friend.name}
                            </p>
                            <p className="text-xs text-brown-500 truncate">
                              {fBook ? fBook.title : friend.favoriteGenres[0]}
                            </p>
                          </div>
                        </div>
                        <Link to={`/chat?user=${friend.id}`}>
                          <Button
                            variant="outline"
                            size="sm"
                            leftIcon={<MessageCircle className="w-3.5 h-3.5" />}
                          >
                            Chat
                          </Button>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="bg-white border border-cream-300 rounded-3xl p-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Tips Matching
              </p>
              <p className="text-xs sm:text-sm text-brown-600 leading-relaxed">
                Teman baca dengan tingkat kecocokan di atas <strong>85%</strong> biasanya memiliki
                target halaman yang seimbang, sehingga lebih mudah menjaga{' '}
                <strong>Shared Streak</strong> bersama setiap hari.
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* Match Celebration Modal */}
      <Modal
        open={Boolean(matchResult)}
        onClose={() => setMatchResult(null)}
        maxWidth="max-w-md"
        showClose={false}
      >
        {matchResult && (
          <div className="text-center space-y-5 py-3">
            <Badge tone="orange" icon={<Sparkles className="w-3.5 h-3.5" />}>
              Teman Baca Baru!
            </Badge>

            <div className="flex items-center justify-center gap-4 py-2">
              <Avatar
                initials={user.initials}
                color={user.avatarColor}
                size="xl"
                ring
              />
              <div className="w-10 h-10 rounded-full bg-orange-500 text-cream-50 inline-flex items-center justify-center shadow-paper">
                <Heart className="w-5 h-5 fill-cream-50" />
              </div>
              <Avatar
                initials={matchResult.initials}
                color={matchResult.avatarColor}
                size="xl"
                ring
              />
            </div>

            <div className="space-y-1.5">
              <h2 className="font-serif text-3xl font-bold text-brown-900">
                Kalian Match!
              </h2>
              <p className="text-sm text-brown-600 leading-relaxed">
                Kamu dan <strong>{matchResult.name}</strong> punya tingkat kecocokan{' '}
                <strong className="text-semantic-success">{matchResult.compatibility}%</strong>.
                Sapa sekarang atau langsung ajak Baca Bareng!
              </p>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                leftIcon={<MessageCircle className="w-4 h-4" />}
                onClick={() => {
                  const id = matchResult.id;
                  setMatchResult(null);
                  navigate(`/chat?user=${id}`);
                }}
              >
                Mulai Chat dengan {matchResult.name.split(' ')[0]}
              </Button>
              <Button
                variant="ghost"
                size="md"
                fullWidth
                onClick={() => setMatchResult(null)}
              >
                Lanjut Cari Teman Baca
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </AppShell>
  );
}
