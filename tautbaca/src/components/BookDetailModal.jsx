import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, BookmarkCheck, BookOpen, Star, Users, Check } from 'lucide-react';
import Modal from './ui/Modal';
import BookCover from './ui/BookCover';
import Badge from './ui/Badge';
import Button from './ui/Button';
import { useApp } from '../context/AppContext';

export default function BookDetailModal({ book, onClose }) {
  const {
    savedBookIds,
    finishedBookIds,
    toggleSaveBook,
    markBookFinished,
    readers,
    matchedIds,
    startReadTogether,
    requireAuth,
  } = useApp();
  const navigate = useNavigate();

  const availablePartners = readers.filter((r) => matchedIds.includes(r.id));
  const [partnerId, setPartnerId] = useState(availablePartners[0]?.id || readers[0]?.id);
  const [showInvite, setShowInvite] = useState(false);

  if (!book) return null;

  const isSaved = savedBookIds.includes(book.id);
  const isFinished = finishedBookIds.includes(book.id);

  const handleStartReadTogether = () => {
    if (!requireAuth('Masuk untuk mengajak teman membaca bareng.')) return;
    const session = startReadTogether({ partnerId, bookId: book.id, dailyTarget: 20 });
    if (session) {
      onClose?.();
      navigate('/read-together');
    }
  };

  return (
    <Modal open={Boolean(book)} onClose={onClose} title="Detail Buku" maxWidth="max-w-2xl">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-5">
          <div className="flex justify-center sm:justify-start">
            <BookCover book={book} size="lg" />
          </div>
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="orange">{book.genre}</Badge>
              <Badge tone="neutral" icon={<Star className="w-3 h-3 fill-semantic-warning text-semantic-warning" />}>
                {book.rating}
              </Badge>
              <span className="text-xs text-brown-500">
                {book.pages} halaman · {book.year}
              </span>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-brown-900">{book.title}</h2>
              <p className="text-sm font-medium text-brown-600 mt-0.5">{book.author}</p>
            </div>
            <p className="text-sm text-brown-700 leading-relaxed">{book.synopsis}</p>
            <div className="flex items-center gap-2 text-xs text-brown-500">
              <Users className="w-4 h-4 text-orange-500" />
              <span>{book.readersCount.toLocaleString('id-ID')} pembaca aktif di TautBaca</span>
            </div>
          </div>
        </div>

        {book.highlight && (
          <blockquote className="quote-block text-sm sm:text-base">{book.highlight}</blockquote>
        )}

        <div className="flex flex-wrap gap-2.5 pt-2 border-t border-cream-200">
          <Button
            variant={isSaved ? 'secondary' : 'primary'}
            leftIcon={
              isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />
            }
            onClick={() => toggleSaveBook(book.id)}
          >
            {isSaved ? 'Tersimpan di Koleksi' : 'Tambahkan ke Koleksi'}
          </Button>
          <Button
            variant="outline"
            leftIcon={<BookOpen className="w-4 h-4" />}
            onClick={() => {
              if (!requireAuth('Masuk untuk mengajak teman membaca bareng.')) return;
              setShowInvite((v) => !v);
            }}
          >
            Baca Bareng
          </Button>
          <Button
            variant="ghost"
            leftIcon={<Check className="w-4 h-4" />}
            onClick={() => markBookFinished(book.id)}
          >
            {isFinished ? 'Sudah Ditamatkan' : 'Tandai Selesai'}
          </Button>
        </div>

        {showInvite && (
          <div className="p-4 rounded-2xl bg-cream-100 border border-cream-300 space-y-3 animate-fade-up">
            <p className="text-sm font-semibold text-brown-900">
              Pilih teman untuk membaca {book.title} bersama:
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <select
                value={partnerId}
                onChange={(e) => setPartnerId(e.target.value)}
                className="flex-1 h-10 px-3 rounded-xl border border-cream-300 bg-white text-sm text-brown-800 outline-none focus:border-orange-500"
              >
                {(availablePartners.length > 0 ? availablePartners : readers).map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.city})
                  </option>
                ))}
              </select>
              <Button variant="primary" onClick={handleStartReadTogether}>
                Mulai Sesi
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
