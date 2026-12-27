import React, { useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, Eye, Search, Star, X, BookOpen } from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import BookCover from '../components/ui/BookCover';
import EmptyState from '../components/ui/EmptyState';
import BookDetailModal from '../components/BookDetailModal';
import { useApp } from '../context/AppContext';
import { GENRES } from '../data/mockData';

export default function ExplorePage() {
  const { books, savedBookIds, toggleSaveBook } = useApp();
  const [query, setQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('Semua');
  const [selectedBook, setSelectedBook] = useState(null);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((b) => {
      const matchGenre = selectedGenre === 'Semua' || b.genre === selectedGenre;
      const matchQuery =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.genre.toLowerCase().includes(q) ||
        b.synopsis.toLowerCase().includes(q);
      return matchGenre && matchQuery;
    });
  }, [books, query, selectedGenre]);

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Header */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange-600">
                Katalog Literasi Komunitas
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown-900 mt-0.5">
                Jelajahi Koleksi Buku
              </h1>
              <p className="text-sm text-brown-600 mt-1">
                Simpan buku ke rak pribadimu atau pilih judul untuk mulai sesi Baca Bareng.
              </p>
            </div>
            <Badge tone="neutral" icon={<BookOpen className="w-3.5 h-3.5" />}>
              {filteredBooks.length} judul tersedia
            </Badge>
          </div>

          {/* Search & Genre Filters */}
          <div className="bg-cream-100 border border-cream-300 rounded-2xl p-4 space-y-3.5">
            <div className="relative">
              <Search className="w-4 h-4 text-brown-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari judul buku, penulis, atau kata kunci (mis. Laut Bercerita, James Clear)..."
                className="w-full h-11 pl-10 pr-10 rounded-xl bg-white border border-cream-300 text-sm text-brown-800 placeholder:text-brown-400 outline-none focus:border-orange-500 focus:shadow-focus-orange"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-brown-400 hover:bg-cream-200 hover:text-brown-800"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {GENRES.map((genre) => {
                const active = selectedGenre === genre;
                return (
                  <button
                    key={genre}
                    type="button"
                    onClick={() => setSelectedGenre(genre)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      active
                        ? 'bg-orange-500 text-cream-50 border-orange-500'
                        : 'bg-white text-brown-700 border-cream-300 hover:bg-cream-200'
                    }`}
                  >
                    {genre}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Results */}
        {filteredBooks.length === 0 ? (
          <EmptyState
            icon={<Search className="w-6 h-6" />}
            title="Buku tidak ditemukan"
            description={`Tidak ada judul yang cocok dengan pencarian “${query}” di kategori ${selectedGenre}.`}
            actionLabel="Tampilkan Semua Buku"
            onAction={() => {
              setQuery('');
              setSelectedGenre('Semua');
            }}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredBooks.map((book) => {
              const isSaved = savedBookIds.includes(book.id);
              return (
                <article
                  key={book.id}
                  className="bg-white border border-cream-300 rounded-3xl p-4 sm:p-5 shadow-paper flex flex-col justify-between gap-4 hover:border-cream-400 transition-all"
                >
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedBook(book)}
                      className="shrink-0 hover:-translate-y-0.5 transition-transform"
                    >
                      <BookCover book={book} size="md" />
                    </button>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <Badge tone="orange" size="xs">
                        {book.genre}
                      </Badge>
                      <h2 className="font-serif text-lg font-bold text-brown-900 leading-snug line-clamp-2">
                        {book.title}
                      </h2>
                      <p className="text-xs font-medium text-brown-600">{book.author}</p>
                      <div className="flex items-center gap-2 text-xs text-brown-500 pt-1">
                        <span className="inline-flex items-center gap-1 font-semibold text-brown-800">
                          <Star className="w-3.5 h-3.5 fill-semantic-warning text-semantic-warning" />
                          {book.rating}
                        </span>
                        <span>·</span>
                        <span>{book.pages} hlm</span>
                      </div>
                      <p className="text-xs text-brown-600 leading-relaxed line-clamp-2 pt-1">
                        {book.synopsis}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-cream-200">
                    <Button
                      variant="outline"
                      size="sm"
                      leftIcon={<Eye className="w-3.5 h-3.5" />}
                      onClick={() => setSelectedBook(book)}
                      className="flex-1"
                    >
                      Lihat Detail
                    </Button>
                    <Button
                      variant={isSaved ? 'secondary' : 'primary'}
                      size="sm"
                      leftIcon={
                        isSaved ? (
                          <BookmarkCheck className="w-3.5 h-3.5" />
                        ) : (
                          <Bookmark className="w-3.5 h-3.5" />
                        )
                      }
                      onClick={() => toggleSaveBook(book.id)}
                      className="flex-1"
                    >
                      {isSaved ? 'Tersimpan' : 'Koleksi'}
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <BookDetailModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </AppShell>
  );
}
