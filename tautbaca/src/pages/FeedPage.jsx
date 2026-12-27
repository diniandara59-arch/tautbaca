import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  Flame,
  Heart,
  MessageCircle,
  PlusSquare,
  Send,
  Sparkles,
  Users,
  ArrowRight,
} from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import BookCover from '../components/ui/BookCover';
import EmptyState from '../components/ui/EmptyState';
import CreatePostModal from '../components/CreatePostModal';
import BookDetailModal from '../components/BookDetailModal';
import { useApp } from '../context/AppContext';
import { GENRES } from '../data/mockData';

export default function FeedPage() {
  const {
    isAuthenticated,
    user,
    posts,
    books,
    readers,
    matchedIds,
    individualStreak,
    todayPagesRead,
    readTogetherSessions,
    toggleLikePost,
    toggleSavePost,
    addPostComment,
    requireAuth,
  } = useApp();

  const [searchParams, setSearchParams] = useSearchParams();
  const [composeOpen, setComposeOpen] = useState(searchParams.get('compose') === '1');
  const [genreFilter, setGenreFilter] = useState('Semua');
  const [openComments, setOpenComments] = useState({});
  const [commentDrafts, setCommentDrafts] = useState({});
  const [selectedBook, setSelectedBook] = useState(null);

  const filteredPosts = useMemo(() => {
    if (genreFilter === 'Semua') return posts;
    return posts.filter((p) => p.genre === genreFilter);
  }, [posts, genreFilter]);

  const recommendedReaders = useMemo(
    () => readers.filter((r) => !matchedIds.includes(r.id)).slice(0, 3),
    [readers, matchedIds]
  );

  const topSharedStreak = useMemo(
    () => Math.max(0, ...readTogetherSessions.map((s) => s.sharedStreak)),
    [readTogetherSessions]
  );

  const progressPct = Math.min(100, Math.round((todayPagesRead / user.dailyTarget) * 100));

  const openCompose = () => {
    if (!requireAuth('Masuk untuk membuat postingan di Social Feed.')) return;
    setComposeOpen(true);
  };

  const closeCompose = () => {
    setComposeOpen(false);
    if (searchParams.get('compose')) {
      searchParams.delete('compose');
      setSearchParams(searchParams, { replace: true });
    }
  };

  const handleToggleComments = (postId) => {
    setOpenComments((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  const handleSendComment = (e, postId) => {
    e.preventDefault();
    const draft = commentDrafts[postId] || '';
    if (addPostComment(postId, draft)) {
      setCommentDrafts((prev) => ({ ...prev, [postId]: '' }));
      setOpenComments((prev) => ({ ...prev, [postId]: true }));
    }
  };

  return (
    <AppShell onOpenCreatePost={openCompose}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Main Feed Column */}
          <div className="xl:col-span-8 space-y-5">
            {/* Greeting & Reading Summary Strip */}
            <section className="bg-cream-100 border border-cream-300 rounded-3xl p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-orange-600 uppercase tracking-wider">
                    {isAuthenticated ? 'Selamat datang kembali' : 'Social Feed Publik'}
                  </p>
                  <h1 className="font-serif text-2xl sm:text-3xl font-bold text-brown-900 mt-0.5">
                    {isAuthenticated
                      ? `Halo, ${user.name.split(' ')[0]} — siap melanjutkan halamanmu?`
                      : 'Obrolan hangat & kutipan terbaru'}
                  </h1>
                  <p className="text-xs sm:text-sm text-brown-600 mt-1">
                    {isAuthenticated
                      ? `Hari ini kamu sudah membaca ${todayPagesRead} dari ${user.dailyTarget} halaman target harian.`
                      : 'Masuk untuk menyukai postingan, menulis komentar, atau membagikan kutipanmu sendiri.'}
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="md"
                  leftIcon={<PlusSquare className="w-4 h-4" />}
                  onClick={openCompose}
                  className="shrink-0 self-start sm:self-center"
                >
                  Buat Postingan
                </Button>
              </div>

              {isAuthenticated && (
                <div className="mt-4 pt-4 border-t border-cream-300/80 grid grid-cols-3 gap-3">
                  <div className="bg-white border border-cream-300 rounded-xl px-3 py-2.5">
                    <p className="text-[11px] font-medium text-brown-500">Target Harian</p>
                    <p className="font-serif text-lg font-bold text-brown-900">
                      {progressPct}%
                    </p>
                  </div>
                  <div className="bg-white border border-cream-300 rounded-xl px-3 py-2.5">
                    <p className="text-[11px] font-medium text-brown-500">Streak Pribadi</p>
                    <p className="font-serif text-lg font-bold text-orange-600 flex items-center gap-1">
                      <Flame className="w-4 h-4" /> {individualStreak} hr
                    </p>
                  </div>
                  <div className="bg-white border border-cream-300 rounded-xl px-3 py-2.5">
                    <p className="text-[11px] font-medium text-brown-500">Baca Bareng</p>
                    <p className="font-serif text-lg font-bold text-brown-900">
                      {readTogetherSessions.length} sesi
                    </p>
                  </div>
                </div>
              )}
            </section>

            {/* Genre Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {GENRES.slice(0, 7).map((genre) => {
                const active = genreFilter === genre;
                return (
                  <button
                    key={genre}
                    type="button"
                    onClick={() => setGenreFilter(genre)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      active
                        ? 'bg-brown-900 text-cream-50 border-brown-900'
                        : 'bg-white text-brown-700 border-cream-300 hover:bg-cream-200'
                    }`}
                  >
                    {genre}
                  </button>
                );
              })}
            </div>

            {/* Social Feed Cards */}
            {filteredPosts.length === 0 ? (
              <EmptyState
                icon={<Sparkles className="w-6 h-6" />}
                title="Belum ada postingan di genre ini"
                description="Jadilah yang pertama membagikan ulasan atau kutipan buku di genre ini."
                actionLabel="Reset Filter"
                onAction={() => setGenreFilter('Semua')}
              />
            ) : (
              <div className="space-y-4">
                {filteredPosts.map((post) => {
                  const book = books.find((b) => b.id === post.bookId);
                  const commentsVisible = Boolean(openComments[post.id]);
                  return (
                    <article
                      key={post.id}
                      className="bg-white border border-cream-300 rounded-3xl p-5 sm:p-6 shadow-paper space-y-4"
                    >
                      {/* Post Header */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <Avatar
                            initials={post.authorInitials}
                            name={post.authorName}
                            color={post.authorColor}
                            size="md"
                          />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                              <p className="font-sans text-sm font-bold text-brown-900">
                                {post.authorName}
                              </p>
                              <span className="text-xs text-brown-400">@{post.authorHandle}</span>
                            </div>
                            <p className="text-xs text-brown-500 mt-0.5">
                              {post.type} · {post.timeAgo}
                            </p>
                          </div>
                        </div>
                        <Badge tone="orange" size="xs">
                          {post.genre}
                        </Badge>
                      </div>

                      {/* Body & Quote */}
                      <p className="text-sm sm:text-[15px] text-brown-800 leading-relaxed whitespace-pre-line">
                        {post.content}
                      </p>

                      {post.quote && (
                        <blockquote className="quote-block text-sm sm:text-base">
                          {post.quote}
                        </blockquote>
                      )}

                      {/* Attached Book Card */}
                      {book && (
                        <button
                          type="button"
                          onClick={() => setSelectedBook(book)}
                          className="w-full text-left flex items-center gap-3.5 p-3 rounded-2xl bg-cream-50 hover:bg-cream-100 border border-cream-200 transition-colors"
                        >
                          <BookCover book={book} size="sm" />
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-orange-600">
                              Buku Terkait
                            </p>
                            <p className="font-serif text-base font-bold text-brown-900 truncate">
                              {book.title}
                            </p>
                            <p className="text-xs text-brown-500 truncate">
                              {book.author} · {book.pages} hlm
                            </p>
                          </div>
                          <span className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-brown-600 pr-2">
                            Detail <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </button>
                      )}

                      {/* Action Row */}
                      <div className="flex items-center justify-between pt-2 border-t border-cream-200">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleLikePost(post.id)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                              post.likedByMe
                                ? 'bg-orange-50 text-orange-600'
                                : 'text-brown-600 hover:bg-cream-100'
                            }`}
                          >
                            <Heart
                              className={`w-4 h-4 ${
                                post.likedByMe ? 'fill-orange-500 text-orange-500' : ''
                              }`}
                            />
                            {post.likes}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleToggleComments(post.id)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                              commentsVisible
                                ? 'bg-cream-200 text-brown-900'
                                : 'text-brown-600 hover:bg-cream-100'
                            }`}
                          >
                            <MessageCircle className="w-4 h-4" />
                            {post.comments.length} Komentar
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleSavePost(post.id)}
                          aria-label="Simpan postingan"
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                            post.savedByMe
                              ? 'bg-brown-900 text-cream-50'
                              : 'text-brown-600 hover:bg-cream-100'
                          }`}
                        >
                          <Bookmark
                            className={`w-4 h-4 ${post.savedByMe ? 'fill-cream-50' : ''}`}
                          />
                          <span className="hidden sm:inline">
                            {post.savedByMe ? 'Tersimpan' : 'Simpan'}
                          </span>
                        </button>
                      </div>

                      {/* Comment Drawer */}
                      {commentsVisible && (
                        <div className="pt-3 space-y-3 border-t border-cream-200/70 animate-fade-up">
                          {post.comments.length === 0 ? (
                            <p className="text-xs text-brown-500 italic">
                              Belum ada komentar. Mulai obrolan hangat pertama!
                            </p>
                          ) : (
                            <div className="space-y-2.5">
                              {post.comments.map((c) => (
                                <div
                                  key={c.id}
                                  className="flex items-start gap-2.5 bg-cream-50 rounded-2xl p-3 border border-cream-200"
                                >
                                  <Avatar
                                    initials={c.authorInitials}
                                    color={c.authorColor}
                                    size="xs"
                                  />
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2">
                                      <p className="text-xs font-bold text-brown-900">
                                        {c.authorName}
                                      </p>
                                      <span className="text-[11px] text-brown-400">
                                        {c.timeAgo}
                                      </span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-brown-700 mt-0.5 leading-relaxed">
                                      {c.text}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          <form
                            onSubmit={(e) => handleSendComment(e, post.id)}
                            className="flex items-center gap-2"
                          >
                            <input
                              type="text"
                              placeholder="Tulis balasan hangat..."
                              value={commentDrafts[post.id] || ''}
                              onChange={(e) =>
                                setCommentDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                              }
                              className="flex-1 h-10 px-3.5 rounded-xl bg-white border border-cream-300 text-xs sm:text-sm text-brown-800 outline-none focus:border-orange-500 focus:shadow-focus-orange placeholder:text-brown-400"
                            />
                            <Button
                              type="submit"
                              variant="primary"
                              size="sm"
                              className="!h-10 !px-3.5"
                              aria-label="Kirim komentar"
                            >
                              <Send className="w-4 h-4" />
                            </Button>
                          </form>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <aside className="xl:col-span-4 space-y-5">
            {/* Streak Summary Widget */}
            <div className="bg-brown-900 text-cream-50 rounded-3xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-orange-500 inline-flex items-center justify-center">
                    <Flame className="w-5 h-5 text-cream-50" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-cream-300 font-semibold">
                      Ringkasan Streak
                    </p>
                    <p className="font-serif text-lg font-bold">
                      {individualStreak} Hari Berturut
                    </p>
                  </div>
                </div>
                <Badge tone="orange" size="xs">
                  Shared {topSharedStreak}h
                </Badge>
              </div>

              <div>
                <div className="flex justify-between text-xs text-cream-300 mb-1.5">
                  <span>Progres hari ini</span>
                  <span className="font-semibold text-cream-50">
                    {todayPagesRead} / {user.dailyTarget} hlm
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-brown-700 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-orange-500 transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Link to="/streak" className="flex-1">
                  <Button
                    variant="primary"
                    size="sm"
                    fullWidth
                  >
                    Lihat Streak
                  </Button>
                </Link>
                <Link to="/read-together" className="flex-1">
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    className="!bg-transparent !text-cream-50 !border-cream-400/40 hover:!bg-brown-800"
                  >
                    Baca Bareng
                  </Button>
                </Link>
              </div>
            </div>

            {/* Active Read Together Preview */}
            {readTogetherSessions.length > 0 && (
              <div className="bg-cream-100 border border-cream-300 rounded-3xl p-5 space-y-3.5">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-base font-bold text-brown-900 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-orange-500" /> Baca Bareng Aktif
                  </h2>
                  <Link to="/read-together" className="text-xs font-semibold text-orange-600 hover:underline">
                    Semua
                  </Link>
                </div>
                {readTogetherSessions.slice(0, 2).map((session) => {
                  const book = books.find((b) => b.id === session.bookId);
                  const pct = Math.round((session.myPage / session.totalPages) * 100);
                  return (
                    <Link
                      key={session.id}
                      to="/read-together"
                      className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-cream-300 hover:border-cream-400 transition-colors"
                    >
                      <BookCover book={book} size="xs" />
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="font-serif text-sm font-semibold text-brown-900 truncate">
                          {book?.title}
                        </p>
                        <p className="text-[11px] text-brown-500 truncate">
                          dgn {session.partnerName} · Shared {session.sharedStreak}h
                        </p>
                        <div className="h-1.5 rounded-full bg-cream-200 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-orange-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}

            {/* Recommended Friends */}
            <div className="bg-cream-100 border border-cream-300 rounded-3xl p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-base font-bold text-brown-900 flex items-center gap-2">
                  <Users className="w-4 h-4 text-orange-500" /> Rekomendasi Teman
                </h2>
                <Link to="/matching" className="text-xs font-semibold text-orange-600 hover:underline">
                  Matching
                </Link>
              </div>
              <div className="space-y-2.5">
                {recommendedReaders.length === 0 ? (
                  <p className="text-xs text-brown-500">
                    Semua rekomendasi sudah kamu sukai! Cek tab Pesan untuk mulai mengobrol.
                  </p>
                ) : (
                  recommendedReaders.map((r) => (
                    <Link
                      key={r.id}
                      to="/matching"
                      className="flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-white border border-cream-300 hover:border-orange-200 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Avatar initials={r.initials} color={r.avatarColor} size="sm" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-brown-900 truncate">{r.name}</p>
                          <p className="text-[11px] text-brown-500 truncate">
                            {r.favoriteGenres[0]} · {r.city}
                          </p>
                        </div>
                      </div>
                      <Badge tone="success" size="xs">
                        {r.compatibility}%
                      </Badge>
                    </Link>
                  ))
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>

      <CreatePostModal open={composeOpen} onClose={closeCompose} />
      <BookDetailModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </AppShell>
  );
}
