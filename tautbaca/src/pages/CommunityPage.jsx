import React, { useMemo, useState } from 'react';
import {
  Eye,
  EyeOff,
  Heart,
  MessageCircle,
  MessagesSquare,
  Plus,
  Send,
  ShieldAlert,
} from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import BookCover from '../components/ui/BookCover';
import Modal from '../components/ui/Modal';
import EmptyState from '../components/ui/EmptyState';
import { Input, Textarea } from '../components/ui/Input';
import { useApp } from '../context/AppContext';
import { GENRES } from '../data/mockData';

export default function CommunityPage() {
  const {
    books,
    communityPosts,
    toggleLikeCommunity,
    addCommunityComment,
    createCommunityPost,
    requireAuth,
  } = useApp();

  const [genreFilter, setGenreFilter] = useState('Semua');
  const [revealedSpoilers, setRevealedSpoilers] = useState({});
  const [openReplies, setOpenReplies] = useState({});
  const [replyDrafts, setReplyDrafts] = useState({});
  const [createOpen, setCreateOpen] = useState(false);

  // Create form state
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [bookId, setBookId] = useState(books[0]?.id || '');
  const [genre, setGenre] = useState('Fiksi Sejarah');
  const [hasSpoiler, setHasSpoiler] = useState(false);
  const [formError, setFormError] = useState('');

  const filtered = useMemo(() => {
    if (genreFilter === 'Semua') return communityPosts;
    return communityPosts.filter((p) => p.genre === genreFilter);
  }, [communityPosts, genreFilter]);

  const toggleSpoiler = (id) => {
    setRevealedSpoilers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleOpenCreate = () => {
    if (!requireAuth('Masuk untuk memulai diskusi atau menulis review baru.')) return;
    setCreateOpen(true);
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (title.trim().length < 4 || content.trim().length < 10) {
      setFormError('Judul minimal 4 karakter dan isi diskusi minimal 10 karakter.');
      return;
    }
    const ok = createCommunityPost({ title, content, genre, bookId, hasSpoiler });
    if (ok) {
      setTitle('');
      setContent('');
      setHasSpoiler(false);
      setFormError('');
      setCreateOpen(false);
    }
  };

  const handleSendReply = (e, postId) => {
    e.preventDefault();
    const text = replyDrafts[postId] || '';
    if (addCommunityComment(postId, text)) {
      setReplyDrafts((prev) => ({ ...prev, [postId]: '' }));
      setOpenReplies((prev) => ({ ...prev, [postId]: true }));
    }
  };

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange-600">
              Forum Literasi Aman Spoiler
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown-900 mt-0.5">
              Komunitas & Diskusi
            </h1>
            <p className="text-sm text-brown-600 mt-1">
              Ulasan mendalam, teori karakter, dan obrolan lintas genre dengan perlindungan{' '}
              <strong>Spoiler Warning</strong>.
            </p>
          </div>
          <Button
            variant="primary"
            size="md"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={handleOpenCreate}
          >
            Buat Diskusi / Review
          </Button>
        </div>

        {/* Genre Filters */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {GENRES.slice(0, 7).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGenreFilter(g)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                genreFilter === g
                  ? 'bg-brown-900 text-cream-50 border-brown-900'
                  : 'bg-white text-brown-700 border-cream-300 hover:bg-cream-200'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Discussion List */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={<MessagesSquare className="w-6 h-6" />}
            title="Belum ada diskusi di genre ini"
            description="Mulai topik diskusi atau tulis review pertamamu untuk genre ini."
            actionLabel="Tampilkan Semua Diskusi"
            onAction={() => setGenreFilter('Semua')}
          />
        ) : (
          <div className="space-y-5">
            {filtered.map((item) => {
              const book = books.find((b) => b.id === item.bookId);
              const isRevealed = Boolean(revealedSpoilers[item.id]);
              const showSpoilerMask = item.hasSpoiler && !isRevealed;
              const repliesOpen = Boolean(openReplies[item.id]);

              return (
                <article
                  key={item.id}
                  className="bg-white border border-cream-300 rounded-3xl p-5 sm:p-6 shadow-paper space-y-4"
                >
                  {/* Top Meta */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar
                        initials={item.authorInitials}
                        color={item.authorColor}
                        size="md"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-brown-900 truncate">
                          {item.authorName}
                        </p>
                        <p className="text-xs text-brown-500">{item.timeAgo}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      <Badge tone="orange" size="xs">
                        {item.genre}
                      </Badge>
                      {item.hasSpoiler && (
                        <Badge
                          tone="warning"
                          size="xs"
                          icon={<ShieldAlert className="w-3 h-3" />}
                        >
                          Spoiler Warning
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Book Chip */}
                  {book && (
                    <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-cream-100 border border-cream-200">
                      <BookCover book={book} size="xs" className="!w-6 !h-8 !p-0.5 !rounded" />
                      <span className="font-serif text-xs font-semibold text-brown-900">
                        {book.title}
                      </span>
                      <span className="text-[11px] text-brown-500">· {book.author}</span>
                    </div>
                  )}

                  <h2 className="font-serif text-xl font-bold text-brown-900 leading-snug">
                    {item.title}
                  </h2>

                  {/* Spoiler Protected Content */}
                  <div className="relative rounded-2xl overflow-hidden">
                    <p
                      className={`text-sm sm:text-[15px] text-brown-800 leading-relaxed whitespace-pre-line ${
                        showSpoilerMask ? 'spoiler-blur p-4 bg-cream-100' : 'spoiler-revealed'
                      }`}
                    >
                      {item.content}
                    </p>
                    {showSpoilerMask && (
                      <div className="absolute inset-0 bg-cream-100/75 backdrop-blur-[1px] flex flex-col items-center justify-center p-4 text-center gap-2.5 border border-semantic-warning/30 rounded-2xl">
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-semantic-warning">
                          <ShieldAlert className="w-4 h-4" />
                          Mengandung bocoran alur cerita (Spoiler)
                        </div>
                        <Button
                          variant="secondary"
                          size="sm"
                          leftIcon={<Eye className="w-3.5 h-3.5" />}
                          onClick={() => toggleSpoiler(item.id)}
                        >
                          Tampilkan Spoiler
                        </Button>
                      </div>
                    )}
                  </div>

                  {item.hasSpoiler && isRevealed && (
                    <button
                      type="button"
                      onClick={() => toggleSpoiler(item.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brown-500 hover:text-orange-600"
                    >
                      <EyeOff className="w-3.5 h-3.5" /> Sembunyikan kembali spoiler
                    </button>
                  )}

                  {/* Footer Actions */}
                  <div className="flex items-center gap-2 pt-2 border-t border-cream-200">
                    <button
                      type="button"
                      onClick={() => toggleLikeCommunity(item.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                        item.likedByMe
                          ? 'bg-orange-50 text-orange-600'
                          : 'text-brown-600 hover:bg-cream-100'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          item.likedByMe ? 'fill-orange-500 text-orange-500' : ''
                        }`}
                      />
                      {item.likes}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenReplies((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                        repliesOpen
                          ? 'bg-cream-200 text-brown-900'
                          : 'text-brown-600 hover:bg-cream-100'
                      }`}
                    >
                      <MessageCircle className="w-4 h-4" />
                      {item.comments.length} Balasan
                    </button>
                  </div>

                  {/* Replies */}
                  {repliesOpen && (
                    <div className="pt-3 space-y-3 border-t border-cream-200/70 animate-fade-up">
                      {item.comments.length === 0 ? (
                        <p className="text-xs text-brown-500 italic">
                          Belum ada balasan. Bagikan sudut pandangmu!
                        </p>
                      ) : (
                        <div className="space-y-2">
                          {item.comments.map((c) => (
                            <div
                              key={c.id}
                              className="flex items-start gap-2.5 p-3 rounded-2xl bg-cream-50 border border-cream-200"
                            >
                              <Avatar initials={c.authorInitials} color={c.authorColor} size="xs" />
                              <div className="min-w-0 flex-1">
                                <div className="flex justify-between gap-2">
                                  <p className="text-xs font-bold text-brown-900">{c.authorName}</p>
                                  <span className="text-[11px] text-brown-400">{c.timeAgo}</span>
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
                        onSubmit={(e) => handleSendReply(e, item.id)}
                        className="flex items-center gap-2"
                      >
                        <input
                          type="text"
                          placeholder="Tulis balasan diskusi..."
                          value={replyDrafts[item.id] || ''}
                          onChange={(e) =>
                            setReplyDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                          }
                          className="flex-1 h-10 px-3.5 rounded-xl bg-white border border-cream-300 text-xs sm:text-sm text-brown-800 outline-none focus:border-orange-500 focus:shadow-focus-orange placeholder:text-brown-400"
                        />
                        <Button type="submit" variant="primary" size="sm" className="!h-10 !px-3.5">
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

      {/* Create Community Post Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Buat Diskusi / Review Baru"
        subtitle="Gunakan penanda Spoiler Warning jika membahas bagian akhir cerita."
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleCreateSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-brown-700 mb-1.5">Buku</label>
              <select
                value={bookId}
                onChange={(e) => {
                  const id = e.target.value;
                  setBookId(id);
                  const found = books.find((b) => b.id === id);
                  if (found) setGenre(found.genre);
                }}
                className="w-full h-11 px-3 rounded-xl border border-cream-300 bg-white text-sm text-brown-800 outline-none focus:border-orange-500"
              >
                {books.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-brown-700 mb-1.5">Genre</label>
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="w-full h-11 px-3 rounded-xl border border-cream-300 bg-white text-sm text-brown-800 outline-none focus:border-orange-500"
              >
                {GENRES.filter((g) => g !== 'Semua').map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Input
            label="Judul Topik / Review"
            placeholder="Contoh: Teori kecil di balik epilog Laut Bercerita"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (formError) setFormError('');
            }}
          />

          <Textarea
            label="Isi Diskusi"
            rows={4}
            placeholder="Tuliskan review, analisis karakter, atau pertanyaan diskusi..."
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              if (formError) setFormError('');
            }}
            error={formError}
          />

          <label className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-semantic-warning-bg border border-semantic-warning/25 cursor-pointer">
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="w-4 h-4 text-semantic-warning shrink-0" />
              <div>
                <p className="text-xs font-bold text-brown-900">Aktifkan Spoiler Warning</p>
                <p className="text-[11px] text-brown-600">
                  Teks akan otomatis terblur sampai pembaca menekan tombol tampilkan.
                </p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={hasSpoiler}
              onChange={(e) => setHasSpoiler(e.target.checked)}
              className="w-4 h-4 accent-orange-500"
            />
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setCreateOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary">
              Terbitkan Diskusi
            </Button>
          </div>
        </form>
      </Modal>
    </AppShell>
  );
}
