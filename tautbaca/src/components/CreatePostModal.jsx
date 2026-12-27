import React, { useState } from 'react';
import { Feather, Quote } from 'lucide-react';
import Modal from './ui/Modal';
import Button from './ui/Button';
import { Input, Textarea } from './ui/Input';
import { useApp } from '../context/AppContext';
import { GENRES } from '../data/mockData';

const POST_TYPES = ['Catatan Bacaan', 'Kutipan & Refleksi', 'Ulasan Ringkas', 'Diskusi'];

export default function CreatePostModal({ open, onClose }) {
  const { books, createPost } = useApp();
  const [type, setType] = useState(POST_TYPES[0]);
  const [bookId, setBookId] = useState(books[0]?.id || '');
  const [genre, setGenre] = useState('Fiksi Sejarah');
  const [content, setContent] = useState('');
  const [quote, setQuote] = useState('');
  const [error, setError] = useState('');

  const handleBookChange = (id) => {
    setBookId(id);
    const found = books.find((b) => b.id === id);
    if (found) setGenre(found.genre);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (content.trim().length < 8) {
      setError('Tuliskan minimal 8 karakter catatan atau ulasanmu.');
      return;
    }
    const ok = createPost({ content, quote, genre, bookId, type });
    if (ok) {
      setContent('');
      setQuote('');
      setError('');
      onClose?.();
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Buat Postingan Literasi"
      subtitle="Bagikan kutipan berkesan, ulasan singkat, atau catatan bacaanmu hari ini."
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-brown-700 mb-2">
            Jenis Postingan
          </label>
          <div className="flex flex-wrap gap-2">
            {POST_TYPES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  type === t
                    ? 'bg-brown-900 text-cream-50 border-brown-900'
                    : 'bg-cream-100 text-brown-700 border-cream-300 hover:bg-cream-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-semibold text-brown-700 mb-1.5">
              Buku Terkait
            </label>
            <select
              value={bookId}
              onChange={(e) => handleBookChange(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-cream-300 bg-white text-sm text-brown-800 outline-none focus:border-orange-500 focus:shadow-focus-orange"
            >
              {books.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title} — {b.author}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-brown-700 mb-1.5">
              Genre
            </label>
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-cream-300 bg-white text-sm text-brown-800 outline-none focus:border-orange-500 focus:shadow-focus-orange"
            >
              {GENRES.filter((g) => g !== 'Semua').map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Textarea
          label="Cerita / Ulasanmu"
          placeholder="Apa yang paling membekas dari halaman yang baru kamu baca?"
          rows={4}
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            if (error) setError('');
          }}
          error={error}
        />

        <Input
          label="Kutipan Favorit (Opsional)"
          placeholder="Salin kalimat yang ingin kamu sematkan..."
          leftIcon={<Quote className="w-4 h-4" />}
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          helperText="Akan tampil dengan gaya tipografi Literata yang hangat."
        />

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <Button variant="ghost" onClick={onClose}>
            Batal
          </Button>
          <Button type="submit" variant="primary" leftIcon={<Feather className="w-4 h-4" />}>
            Terbitkan Postingan
          </Button>
        </div>
      </form>
    </Modal>
  );
}
