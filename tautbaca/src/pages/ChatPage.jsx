import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, MessageCircle, Send, Users } from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import EmptyState from '../components/ui/EmptyState';
import { Input } from '../components/ui/Input';
import { useApp } from '../context/AppContext';

export default function ChatPage() {
  const {
    readers,
    books,
    matchedIds,
    messages,
    sendMessage,
    startReadTogether,
    requireAuth,
  } = useApp();

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const matchedFriends = useMemo(
    () => readers.filter((r) => matchedIds.includes(r.id)),
    [readers, matchedIds]
  );

  const initialPartnerId = searchParams.get('user') || matchedFriends[0]?.id || null;
  const [activePartnerId, setActivePartnerId] = useState(initialPartnerId);
  const [mobileShowThread, setMobileShowThread] = useState(Boolean(searchParams.get('user')));
  const [draft, setDraft] = useState('');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteBookId, setInviteBookId] = useState(books[0]?.id || '');
  const [inviteTarget, setInviteTarget] = useState(20);
  const endRef = useRef(null);

  useEffect(() => {
    const paramUser = searchParams.get('user');
    if (paramUser && matchedIds.includes(paramUser)) {
      setActivePartnerId(paramUser);
      setMobileShowThread(true);
    } else if (!activePartnerId && matchedFriends[0]) {
      setActivePartnerId(matchedFriends[0].id);
    }
  }, [searchParams, matchedIds, matchedFriends, activePartnerId]);

  const activePartner = matchedFriends.find((r) => r.id === activePartnerId) || matchedFriends[0];
  const activeMessages = activePartner ? messages[activePartner.id] || [] : [];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages.length, activePartner?.id]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!activePartner) return;
    if (sendMessage(activePartner.id, draft)) {
      setDraft('');
    }
  };

  const handleOpenInvite = () => {
    if (!requireAuth('Masuk untuk mengajak teman membaca bareng.')) return;
    setInviteBookId(activePartner?.currentBookId || books[0]?.id);
    setInviteOpen(true);
  };

  const handleConfirmInvite = (e) => {
    e.preventDefault();
    if (!activePartner) return;
    const book = books.find((b) => b.id === inviteBookId);
    const session = startReadTogether({
      partnerId: activePartner.id,
      bookId: inviteBookId,
      dailyTarget: inviteTarget,
    });
    if (session) {
      sendMessage(
        activePartner.id,
        `Aku baru saja mengajakmu Baca Bareng buku “${book?.title}” dengan target ${inviteTarget} halaman/hari. Yuk jaga Shared Streak kita!`
      );
      setInviteOpen(false);
      navigate('/read-together');
    }
  };

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange-600">
            Ruang Obrolan Literasi
          </p>
          <h1 className="font-serif text-3xl font-bold text-brown-900 mt-0.5">Pesan</h1>
        </div>

        {matchedFriends.length === 0 ? (
          <EmptyState
            icon={<Users className="w-6 h-6" />}
            title="Belum ada teman yang match"
            description="Cocokkan dirimu dengan sesama pembaca di halaman Matching untuk mulai bertukar pesan."
            actionLabel="Cari Teman Baca"
            onAction={() => navigate('/matching')}
          />
        ) : (
          <div className="bg-white border border-cream-300 rounded-3xl shadow-paper overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[540px] lg:h-[640px]">
            {/* Friends List */}
            <aside
              className={`md:col-span-4 border-r border-cream-300 bg-cream-100/60 flex flex-col ${
                mobileShowThread ? 'hidden md:flex' : 'flex'
              }`}
            >
              <div className="px-4 py-3.5 border-b border-cream-300 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-brown-600">
                  Teman Match ({matchedFriends.length})
                </span>
                <Badge tone="orange" size="xs">Aktif</Badge>
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-cream-200">
                {matchedFriends.map((friend) => {
                  const thread = messages[friend.id] || [];
                  const lastMsg = thread[thread.length - 1];
                  const isActive = activePartner?.id === friend.id;
                  return (
                    <button
                      key={friend.id}
                      type="button"
                      onClick={() => {
                        setActivePartnerId(friend.id);
                        setMobileShowThread(true);
                      }}
                      className={`w-full text-left px-4 py-3.5 flex items-start gap-3 transition-colors ${
                        isActive ? 'bg-orange-50' : 'hover:bg-cream-200/60'
                      }`}
                    >
                      <Avatar
                        initials={friend.initials}
                        color={friend.avatarColor}
                        size="md"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-bold text-brown-900 truncate">
                            {friend.name}
                          </p>
                          <span className="text-[11px] text-brown-400 shrink-0">
                            {lastMsg?.time || ''}
                          </span>
                        </div>
                        <p className="text-xs text-brown-500 truncate mt-0.5">
                          {lastMsg
                            ? `${lastMsg.sender === 'me' ? 'Kamu: ' : ''}${lastMsg.text}`
                            : 'Mulai sapaan pertama!'}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Conversation Pane */}
            <section
              className={`md:col-span-8 flex flex-col bg-cream-50/40 ${
                mobileShowThread ? 'flex' : 'hidden md:flex'
              }`}
            >
              {activePartner ? (
                <>
                  {/* Thread Header */}
                  <div className="px-4 sm:px-6 py-3.5 bg-white border-b border-cream-300 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <button
                        type="button"
                        onClick={() => setMobileShowThread(false)}
                        aria-label="Kembali ke daftar pesan"
                        className="md:hidden p-1.5 rounded-lg text-brown-600 hover:bg-cream-200"
                      >
                        <ArrowLeft className="w-5 h-5" />
                      </button>
                      <Avatar
                        initials={activePartner.initials}
                        color={activePartner.avatarColor}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-brown-900 truncate">
                          {activePartner.name}
                        </p>
                        <p className="text-xs text-brown-500 truncate">
                          {activePartner.city} · {activePartner.favoriteGenres[0]}
                        </p>
                      </div>
                    </div>

                    <Button
                      variant="primary"
                      size="sm"
                      leftIcon={<BookOpen className="w-3.5 h-3.5" />}
                      onClick={handleOpenInvite}
                    >
                      <span className="hidden sm:inline">Ajak Baca Bareng</span>
                      <span className="sm:hidden">Bareng</span>
                    </Button>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-3">
                    {activeMessages.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-2">
                        <div className="w-11 h-11 rounded-2xl bg-orange-50 text-orange-600 inline-flex items-center justify-center">
                          <MessageCircle className="w-5 h-5" />
                        </div>
                        <p className="font-serif text-base font-semibold text-brown-900">
                          Mulai obrolan dengan {activePartner.name.split(' ')[0]}
                        </p>
                        <p className="text-xs text-brown-500 max-w-xs">
                          Tanyakan pendapatnya tentang buku yang sedang ia baca atau langsung ajak
                          Baca Bareng!
                        </p>
                      </div>
                    ) : (
                      activeMessages.map((msg) => {
                        const isMe = msg.sender === 'me';
                        return (
                          <div
                            key={msg.id}
                            className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[82%] sm:max-w-[70%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
                                isMe
                                  ? 'bg-orange-500 text-cream-50 rounded-br-sm'
                                  : 'bg-white border border-cream-300 text-brown-800 rounded-bl-sm'
                              }`}
                            >
                              <p>{msg.text}</p>
                              <p
                                className={`text-[10px] mt-1 text-right ${
                                  isMe ? 'text-orange-100' : 'text-brown-400'
                                }`}
                              >
                                {msg.time}
                              </p>
                            </div>
                          </div>
                        );
                      })
                    )}
                    <div ref={endRef} />
                  </div>

                  {/* Composer */}
                  <form
                    onSubmit={handleSend}
                    className="px-4 sm:px-6 py-3.5 bg-white border-t border-cream-300 flex items-center gap-2.5"
                  >
                    <input
                      type="text"
                      placeholder={`Tulis pesan untuk ${activePartner.name.split(' ')[0]}...`}
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      className="flex-1 h-11 px-4 rounded-xl bg-cream-50 border border-cream-300 text-sm text-brown-800 placeholder:text-brown-400 outline-none focus:bg-white focus:border-orange-500 focus:shadow-focus-orange"
                    />
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      className="!h-11"
                      rightIcon={<Send className="w-4 h-4" />}
                    >
                      Kirim
                    </Button>
                  </form>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center p-6 text-sm text-brown-500">
                  Pilih teman untuk membuka percakapan.
                </div>
              )}
            </section>
          </div>
        )}
      </div>

      {/* Invite Read Together Modal */}
      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title={`Ajak ${activePartner?.name || 'Teman'} Baca Bareng`}
        subtitle="Pilih buku dan target halaman harian untuk menjaga Shared Streak bersama."
        maxWidth="max-w-md"
      >
        <form onSubmit={handleConfirmInvite} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-brown-700 mb-1.5">
              Pilih Buku
            </label>
            <select
              value={inviteBookId}
              onChange={(e) => setInviteBookId(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-cream-300 bg-white text-sm text-brown-800 outline-none focus:border-orange-500"
            >
              {books.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title} — {b.author} ({b.pages} hlm)
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Target Harian Bersama (halaman / hari)"
            type="number"
            min={5}
            max={100}
            value={inviteTarget}
            onChange={(e) => setInviteTarget(e.target.value)}
            helperText="Shared streak bertambah otomatis setiap kalian berdua mencapai target ini."
          />

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setInviteOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary" leftIcon={<BookOpen className="w-4 h-4" />}>
              Kirim Undangan
            </Button>
          </div>
        </form>
      </Modal>
    </AppShell>
  );
}
