import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  Plus,
  Quote,
  Sparkles,
  TrendingUp,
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

export default function ReadTogetherPage() {
  const {
    books,
    readers,
    user,
    readTogetherSessions,
    updateReadProgress,
    simulatePartnerProgress,
    addReadNote,
    startReadTogether,
    requireAuth,
  } = useApp();

  const [selectedId, setSelectedId] = useState(readTogetherSessions[0]?.id || null);
  const [progressModalOpen, setProgressModalOpen] = useState(false);
  const [newPage, setNewPage] = useState(0);
  const [newSessionOpen, setNewSessionOpen] = useState(false);
  const [sessionBookId, setSessionBookId] = useState(books[2]?.id || books[0].id);
  const [sessionPartnerId, setSessionPartnerId] = useState(readers[2]?.id || readers[0].id);
  const [sessionTarget, setSessionTarget] = useState(20);

  const [notePage, setNotePage] = useState('');
  const [noteText, setNoteText] = useState('');
  const [noteHighlight, setNoteHighlight] = useState('');

  const activeSession =
    readTogetherSessions.find((s) => s.id === selectedId) || readTogetherSessions[0];
  const activeBook = activeSession ? books.find((b) => b.id === activeSession.bookId) : null;

  const myPct = activeSession
    ? Math.min(100, Math.round((activeSession.myPage / activeSession.totalPages) * 100))
    : 0;
  const partnerPct = activeSession
    ? Math.min(100, Math.round((activeSession.partnerPage / activeSession.totalPages) * 100))
    : 0;
  const myTargetMet = activeSession ? activeSession.myTodayPages >= activeSession.dailyTarget : false;
  const partnerTargetMet = activeSession
    ? activeSession.partnerTodayPages >= activeSession.dailyTarget
    : false;
  const bothMet = myTargetMet && partnerTargetMet;

  const openUpdateModal = () => {
    if (!requireAuth('Masuk untuk memperbarui progres Baca Bareng.')) return;
    if (!activeSession) return;
    setNewPage(Math.min(activeSession.totalPages, activeSession.myPage + 15));
    setProgressModalOpen(true);
  };

  const handleSaveProgress = (e) => {
    e.preventDefault();
    if (!activeSession) return;
    updateReadProgress(activeSession.id, newPage);
    setProgressModalOpen(false);
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!activeSession) return;
    const ok = addReadNote(activeSession.id, {
      page: notePage || activeSession.myPage,
      text: noteText,
      highlight: noteHighlight,
    });
    if (ok) {
      setNotePage('');
      setNoteText('');
      setNoteHighlight('');
    }
  };

  const handleCreateSession = (e) => {
    e.preventDefault();
    const created = startReadTogether({
      partnerId: sessionPartnerId,
      bookId: sessionBookId,
      dailyTarget: sessionTarget,
    });
    if (created) {
      setSelectedId(created.id);
      setNewSessionOpen(false);
    }
  };

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange-600">
              Membaca Asinkron Bersama
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown-900 mt-0.5">
              Baca Bareng
            </h1>
            <p className="text-sm text-brown-600 mt-1">
              Baca di ritme masing-masing, tinggalkan catatan & highlight, lalu rayakan Shared
              Streak saat keduanya mencapai target.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/streak">
              <Button variant="outline" size="md" leftIcon={<Flame className="w-4 h-4 text-orange-500" />}>
                Lihat Shared Streak
              </Button>
            </Link>
            <Button
              variant="primary"
              size="md"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={() => {
                if (!requireAuth('Masuk untuk memulai sesi Baca Bareng baru.')) return;
                setNewSessionOpen(true);
              }}
            >
              Sesi Baru
            </Button>
          </div>
        </div>

        {!activeSession ? (
          <EmptyState
            icon={<BookOpen className="w-6 h-6" />}
            title="Belum ada sesi Baca Bareng"
            description="Ajak teman baca untuk membaca buku yang sama secara asinkron dan mulai bangun Shared Streak."
            actionLabel="Mulai Sesi Baru"
            onAction={() => setNewSessionOpen(true)}
          />
        ) : (
          <>
            {/* Session Selector Tabs */}
            <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
              {readTogetherSessions.map((s) => {
                const b = books.find((item) => item.id === s.bookId);
                const active = s.id === activeSession.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedId(s.id)}
                    className={`shrink-0 flex items-center gap-3 px-4 py-2.5 rounded-2xl border text-left transition-all ${
                      active
                        ? 'bg-brown-900 text-cream-50 border-brown-900 shadow-paper'
                        : 'bg-white text-brown-800 border-cream-300 hover:bg-cream-100'
                    }`}
                  >
                    <Avatar initials={s.partnerInitials} color={s.partnerColor} size="xs" />
                    <div>
                      <p className="font-serif text-sm font-semibold leading-tight">
                        {b?.title || 'Buku'}
                      </p>
                      <p className={`text-[11px] ${active ? 'text-cream-300' : 'text-brown-500'}`}>
                        dgn {s.partnerName} · {s.sharedStreak} hr
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Book Progress Panel */}
              <div className="lg:col-span-7 space-y-5">
                <section className="bg-white border border-cream-300 rounded-3xl p-5 sm:p-7 shadow-paper space-y-6">
                  <div className="flex flex-col sm:flex-row gap-5 items-start">
                    <BookCover book={activeBook} size="md" />
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone="orange">{activeBook?.genre}</Badge>
                        <Badge tone="success" icon={<Flame className="w-3.5 h-3.5" />}>
                          Shared Streak: {activeSession.sharedStreak} hari
                        </Badge>
                      </div>
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brown-900">
                        {activeBook?.title}
                      </h2>
                      <p className="text-sm text-brown-600">
                        {activeBook?.author} · Bersama{' '}
                        <strong className="text-brown-900">{activeSession.partnerName}</strong>
                      </p>
                      <p className="text-xs text-brown-500 flex items-center gap-1.5 pt-1">
                        <Clock className="w-3.5 h-3.5 text-orange-500" />
                        Dimulai {activeSession.startedAt} · Target {activeSession.dailyTarget}{' '}
                        hlm/hari ({activeSession.weeklyTarget} hlm/minggu)
                      </p>
                    </div>
                  </div>

                  {/* Dual Progress Bars */}
                  <div className="space-y-4 pt-2 border-t border-cream-200">
                    {/* My progress */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-bold text-brown-900 flex items-center gap-2">
                          <Avatar initials={user.initials} color={user.avatarColor} size="xs" />
                          {user.name.split(' ')[0]} (Kamu)
                        </span>
                        <span className="font-semibold text-brown-700">
                          {activeSession.myPage} / {activeSession.totalPages} hlm ({myPct}%)
                        </span>
                      </div>
                      <div className="h-3 rounded-full bg-cream-200 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-orange-500 transition-all duration-300"
                          style={{ width: `${myPct}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[11px] font-medium">
                        <span className={myTargetMet ? 'text-semantic-success' : 'text-brown-500'}>
                          Hari ini: {activeSession.myTodayPages}/{activeSession.dailyTarget} hlm{' '}
                          {myTargetMet ? '✓ Tercapai' : '(belum selesai)'}
                        </span>
                      </div>
                    </div>

                    {/* Partner progress */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-bold text-brown-900 flex items-center gap-2">
                          <Avatar
                            initials={activeSession.partnerInitials}
                            color={activeSession.partnerColor}
                            size="xs"
                          />
                          {activeSession.partnerName}
                        </span>
                        <span className="font-semibold text-brown-700">
                          {activeSession.partnerPage} / {activeSession.totalPages} hlm ({partnerPct}%)
                        </span>
                      </div>
                      <div className="h-3 rounded-full bg-cream-200 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-semantic-success transition-all duration-300"
                          style={{ width: `${partnerPct}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[11px] font-medium">
                        <span
                          className={partnerTargetMet ? 'text-semantic-success' : 'text-brown-500'}
                        >
                          Hari ini: {activeSession.partnerTodayPages}/{activeSession.dailyTarget} hlm{' '}
                          {partnerTargetMet ? '✓ Tercapai' : '(sedang membaca)'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Status Banner */}
                  <div
                    className={`p-4 rounded-2xl border text-xs sm:text-sm flex items-start gap-2.5 ${
                      bothMet
                        ? 'bg-semantic-success-bg border-semantic-success/25 text-semantic-success'
                        : 'bg-orange-50 border-orange-200 text-brown-800'
                    }`}
                  >
                    {bothMet ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-orange-500" />
                    )}
                    <span>
                      {bothMet
                        ? `Target hari ini terpenuhi oleh kalian berdua! Shared Streak bertahan di ${activeSession.sharedStreak} hari.`
                        : myTargetMet
                          ? `Hebat! Targetmu sudah selesai. Begitu ${activeSession.partnerName.split(' ')[0]} menyelesaikan targetnya, Shared Streak otomatis naik!`
                          : `Baca ${Math.max(1, activeSession.dailyTarget - activeSession.myTodayPages)} halaman lagi untuk memenuhi target harian sesi ini.`}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-2.5">
                    <Button
                      variant="primary"
                      size="md"
                      leftIcon={<TrendingUp className="w-4 h-4" />}
                      onClick={openUpdateModal}
                    >
                      Update Progress
                    </Button>
                    {!partnerTargetMet && (
                      <Button
                        variant="outline"
                        size="md"
                        onClick={() => simulatePartnerProgress(activeSession.id)}
                      >
                        Simulasikan {activeSession.partnerName.split(' ')[0]} Selesai
                      </Button>
                    )}
                  </div>
                </section>

                {/* Add Note & Highlight Form */}
                <section className="bg-cream-100 border border-cream-300 rounded-3xl p-5 sm:p-6 space-y-4">
                  <h3 className="font-serif text-lg font-bold text-brown-900">
                    Tinggalkan Catatan & Highlight
                  </h3>
                  <form onSubmit={handleAddNote} className="space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <Input
                        label="Halaman"
                        type="number"
                        min={1}
                        max={activeSession.totalPages}
                        placeholder={String(activeSession.myPage || 1)}
                        value={notePage}
                        onChange={(e) => setNotePage(e.target.value)}
                      />
                      <Input
                        label="Kutipan / Highlight (Opsional)"
                        placeholder="Salin kalimat berkesan..."
                        leftIcon={<Quote className="w-4 h-4" />}
                        value={noteHighlight}
                        onChange={(e) => setNoteHighlight(e.target.value)}
                        containerClassName="sm:col-span-2"
                      />
                    </div>
                    <Textarea
                      label="Catatan Tepi untuk Teman Bacamu"
                      rows={3}
                      placeholder="Tulis reaksimu tanpa spoiler untuk halaman yang akan dibaca..."
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                    />
                    <div className="flex justify-end">
                      <Button type="submit" variant="secondary" size="sm">
                        Simpan Catatan
                      </Button>
                    </div>
                  </form>
                </section>
              </div>

              {/* Right: Shared Notes & Highlights Timeline */}
              <aside className="lg:col-span-5 space-y-4">
                <div className="bg-white border border-cream-300 rounded-3xl p-5 sm:p-6 shadow-paper space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-lg font-bold text-brown-900">
                      Catatan & Highlight Bersama
                    </h3>
                    <Badge tone="neutral" size="xs">
                      {activeSession.notes.length}
                    </Badge>
                  </div>

                  {activeSession.notes.length === 0 ? (
                    <div className="p-5 rounded-2xl bg-cream-50 border border-dashed border-cream-400 text-center text-xs text-brown-500">
                      Belum ada catatan tepi. Jadilah yang pertama menulis highlight!
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      {activeSession.notes.map((n) => (
                        <div
                          key={n.id}
                          className="p-4 rounded-2xl bg-cream-50 border border-cream-200 space-y-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-bold text-brown-900">{n.authorName}</p>
                            <Badge tone="orange" size="xs">
                              Hlm {n.page}
                            </Badge>
                          </div>
                          {n.highlight && (
                            <blockquote className="quote-block text-xs sm:text-sm !py-2">
                              {n.highlight}
                            </blockquote>
                          )}
                          {n.text && (
                            <p className="text-xs sm:text-sm text-brown-700 leading-relaxed">
                              {n.text}
                            </p>
                          )}
                          <p className="text-[11px] text-brown-400">{n.timeAgo}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </aside>
            </div>
          </>
        )}
      </div>

      {/* Update Progress Modal */}
      <Modal
        open={progressModalOpen}
        onClose={() => setProgressModalOpen(false)}
        title="Perbarui Progres Bacaan"
        subtitle={activeBook?.title}
        maxWidth="max-w-md"
      >
        {activeSession && (
          <form onSubmit={handleSaveProgress} className="space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-brown-700">
                <span>Posisi halaman saat ini</span>
                <span className="text-orange-600">
                  {newPage} / {activeSession.totalPages} hlm
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={activeSession.totalPages}
                value={newPage}
                onChange={(e) => setNewPage(Number(e.target.value))}
                className="w-full accent-orange-500 cursor-pointer"
              />
            </div>

            <Input
              label="Atau ketik nomor halaman"
              type="number"
              min={0}
              max={activeSession.totalPages}
              value={newPage}
              onChange={(e) => setNewPage(Number(e.target.value))}
              helperText={`Tambahan +${Math.max(
                0,
                Number(newPage) - activeSession.myPage
              )} halaman akan dihitung ke target harianmu.`}
            />

            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setProgressModalOpen(false)}>
                Batal
              </Button>
              <Button type="submit" variant="primary">
                Simpan Progres
              </Button>
            </div>
          </form>
        )}
      </Modal>

      {/* New Session Modal */}
      <Modal
        open={newSessionOpen}
        onClose={() => setNewSessionOpen(false)}
        title="Mulai Sesi Baca Bareng Baru"
        subtitle="Pilih buku dan teman baca yang ingin diajak."
        maxWidth="max-w-md"
      >
        <form onSubmit={handleCreateSession} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-brown-700 mb-1.5">Buku</label>
            <select
              value={sessionBookId}
              onChange={(e) => setSessionBookId(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-cream-300 bg-white text-sm text-brown-800 outline-none focus:border-orange-500"
            >
              {books.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title} — {b.author}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-brown-700 mb-1.5">Teman Baca</label>
            <select
              value={sessionPartnerId}
              onChange={(e) => setSessionPartnerId(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-cream-300 bg-white text-sm text-brown-800 outline-none focus:border-orange-500"
            >
              {readers.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} ({r.city})
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Target Harian (halaman/hari)"
            type="number"
            min={5}
            max={100}
            value={sessionTarget}
            onChange={(e) => setSessionTarget(e.target.value)}
          />

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setNewSessionOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary">
              Mulai Sesi
            </Button>
          </div>
        </form>
      </Modal>
    </AppShell>
  );
}
