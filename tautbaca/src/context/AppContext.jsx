import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  BOOKS,
  DEMO_USER,
  INITIAL_ACTIVITY_DAYS,
  INITIAL_COMMUNITY_POSTS,
  INITIAL_MESSAGES,
  INITIAL_POSTS,
  INITIAL_READ_TOGETHER,
  INITIAL_SHARED_ACTIVITY_DAYS,
  READERS,
} from '../data/mockData';

const STORAGE_KEY = 'tautbaca_state_v1';

const defaultState = {
  isAuthenticated: false,
  user: DEMO_USER,
  savedBookIds: ['laut-bercerita', 'atomic-habits', 'filosofi-teras'],
  finishedBookIds: ['gadis-kretek', 'perahu-kertas', 'negeri-5-menara'],
  posts: INITIAL_POSTS,
  communityPosts: INITIAL_COMMUNITY_POSTS,
  matchedIds: ['u-juna', 'u-nadia'],
  likedCandidateIds: ['u-juna', 'u-nadia'],
  skippedCandidateIds: [],
  messages: INITIAL_MESSAGES,
  readTogetherSessions: INITIAL_READ_TOGETHER,
  individualStreak: 14,
  longestStreak: 21,
  todayPagesRead: 25,
  activityDays: INITIAL_ACTIVITY_DAYS,
  sharedActivityDays: INITIAL_SHARED_ACTIVITY_DAYS,
  reminderEnabled: true,
  reminderTime: '20:30',
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return {
      ...defaultState,
      ...parsed,
      user: { ...DEMO_USER, ...(parsed.user || {}) },
    };
  } catch {
    return defaultState;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const [authModal, setAuthModal] = useState({ open: false, reason: '' });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [state]);

  const showToast = (message, tone = 'success') => {
    setToast({ id: Date.now(), message, tone });
    window.clearTimeout(window.__tautbacaToastTimer);
    window.__tautbacaToastTimer = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  const requireAuth = (reason, callback) => {
    if (!state.isAuthenticated) {
      setAuthModal({
        open: true,
        reason: reason || 'Masuk untuk melanjutkan interaksi ini bersama komunitas TautBaca.',
      });
      return false;
    }
    if (typeof callback === 'function') callback();
    return true;
  };

  const closeAuthModal = () => setAuthModal({ open: false, reason: '' });

  const login = ({ email, name }) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      user: {
        ...prev.user,
        email: email || prev.user.email,
        name: name || prev.user.name,
        handle: name
          ? name.toLowerCase().replace(/[^a-z0-9]/g, '') || prev.user.handle
          : prev.user.handle,
        initials: name
          ? name
              .split(' ')
              .map((w) => w[0])
              .join('')
              .slice(0, 2)
              .toUpperCase()
          : prev.user.initials,
      },
    }));
    closeAuthModal();
    showToast(`Selamat datang kembali, ${name || state.user.name}!`);
  };

  const register = ({ name, email, favoriteGenres }) => {
    const cleanName = name.trim();
    const initials = cleanName
      .split(' ')
      .filter(Boolean)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    const handle = cleanName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'pembacabaru';
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      user: {
        ...prev.user,
        name: cleanName,
        email: email.trim(),
        handle,
        initials: initials || 'TB',
        favoriteGenres:
          favoriteGenres && favoriteGenres.length > 0
            ? favoriteGenres
            : ['Fiksi Sejarah', 'Pengembangan Diri'],
        bio: 'Pembaca baru di TautBaca. Siap menemukan buku favorit dan teman baca seru!',
      },
    }));
    closeAuthModal();
    showToast(`Akun berhasil dibuat! Selamat membaca, ${cleanName}.`);
  };

  const logout = () => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
    showToast('Kamu telah keluar dari akun.', 'info');
  };

  const updateProfile = (patch) => {
    if (!requireAuth('Masuk untuk memperbarui profilmu.')) return;
    setState((prev) => {
      const nextName = patch.name !== undefined ? patch.name : prev.user.name;
      const nextInitials = nextName
        .split(' ')
        .filter(Boolean)
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
      return {
        ...prev,
        user: {
          ...prev.user,
          ...patch,
          initials: nextInitials || prev.user.initials,
        },
        reminderEnabled:
          patch.reminderEnabled !== undefined ? patch.reminderEnabled : prev.reminderEnabled,
        reminderTime: patch.reminderTime !== undefined ? patch.reminderTime : prev.reminderTime,
      };
    });
    showToast('Profil & preferensi berhasil disimpan.');
  };

  const toggleSaveBook = (bookId) => {
    if (!requireAuth('Masuk untuk menyimpan buku ke koleksi pribadimu.')) return;
    const book = BOOKS.find((b) => b.id === bookId);
    setState((prev) => {
      const exists = prev.savedBookIds.includes(bookId);
      const savedBookIds = exists
        ? prev.savedBookIds.filter((id) => id !== bookId)
        : [bookId, ...prev.savedBookIds];
      showToast(
        exists
          ? `${book?.title || 'Buku'} dihapus dari koleksi.`
          : `${book?.title || 'Buku'} ditambahkan ke koleksi!`,
        exists ? 'info' : 'success'
      );
      return { ...prev, savedBookIds };
    });
  };

  const markBookFinished = (bookId) => {
    if (!requireAuth('Masuk untuk mencatat riwayat bacaan.')) return;
    setState((prev) => {
      const exists = prev.finishedBookIds.includes(bookId);
      const finishedBookIds = exists
        ? prev.finishedBookIds.filter((id) => id !== bookId)
        : [bookId, ...prev.finishedBookIds];
      return { ...prev, finishedBookIds };
    });
    showToast('Riwayat bacaan diperbarui.');
  };

  const toggleLikePost = (postId) => {
    if (!requireAuth('Masuk untuk menyukai postingan teman baca.')) return;
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              likedByMe: !p.likedByMe,
              likes: p.likedByMe ? Math.max(0, p.likes - 1) : p.likes + 1,
            }
          : p
      ),
    }));
  };

  const toggleSavePost = (postId) => {
    if (!requireAuth('Masuk untuk menyimpan postingan & kutipan favorit.')) return;
    setState((prev) => {
      const target = prev.posts.find((p) => p.id === postId);
      const nextSaved = !target?.savedByMe;
      showToast(
        nextSaved ? 'Kutipan disimpan ke daftar simpanan.' : 'Postingan dihapus dari simpanan.',
        nextSaved ? 'success' : 'info'
      );
      return {
        ...prev,
        posts: prev.posts.map((p) => (p.id === postId ? { ...p, savedByMe: nextSaved } : p)),
      };
    });
  };

  const addPostComment = (postId, text) => {
    if (!requireAuth('Masuk untuk menulis komentar.')) return false;
    if (!text.trim()) return false;
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c-${Date.now()}`,
                  authorName: prev.user.name,
                  authorInitials: prev.user.initials,
                  authorColor: prev.user.avatarColor,
                  text: text.trim(),
                  timeAgo: 'Baru saja',
                },
              ],
            }
          : p
      ),
    }));
    showToast('Komentar berhasil dikirim.');
    return true;
  };

  const createPost = ({ content, quote, genre, bookId, type }) => {
    if (!requireAuth('Masuk untuk membuat postingan baru.')) return false;
    if (!content.trim()) return false;
    const newPost = {
      id: `p-${Date.now()}`,
      authorId: state.user.id,
      authorName: state.user.name,
      authorHandle: state.user.handle,
      authorInitials: state.user.initials,
      authorColor: state.user.avatarColor,
      timeAgo: 'Baru saja',
      genre: genre || 'Fiksi',
      bookId: bookId || BOOKS[0].id,
      type: type || 'Catatan Bacaan',
      content: content.trim(),
      quote: (quote || '').trim(),
      isSpoiler: false,
      likes: 0,
      likedByMe: false,
      savedByMe: false,
      comments: [],
    };
    setState((prev) => ({
      ...prev,
      posts: [newPost, ...prev.posts],
    }));
    showToast('Postinganmu sudah tayang di Social Feed!');
    return true;
  };

  const toggleLikeCommunity = (postId) => {
    if (!requireAuth('Masuk untuk menyukai diskusi komunitas.')) return;
    setState((prev) => ({
      ...prev,
      communityPosts: prev.communityPosts.map((p) =>
        p.id === postId
          ? {
              ...p,
              likedByMe: !p.likedByMe,
              likes: p.likedByMe ? Math.max(0, p.likes - 1) : p.likes + 1,
            }
          : p
      ),
    }));
  };

  const addCommunityComment = (postId, text) => {
    if (!requireAuth('Masuk untuk membalas diskusi.')) return false;
    if (!text.trim()) return false;
    setState((prev) => ({
      ...prev,
      communityPosts: prev.communityPosts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `cc-${Date.now()}`,
                  authorName: prev.user.name,
                  authorInitials: prev.user.initials,
                  authorColor: prev.user.avatarColor,
                  text: text.trim(),
                  timeAgo: 'Baru saja',
                },
              ],
            }
          : p
      ),
    }));
    showToast('Balasan diskusi ditambahkan.');
    return true;
  };

  const createCommunityPost = ({ title, content, genre, bookId, hasSpoiler }) => {
    if (!requireAuth('Masuk untuk membuat diskusi atau review baru.')) return false;
    if (!title.trim() || !content.trim()) return false;
    const item = {
      id: `cm-${Date.now()}`,
      authorName: state.user.name,
      authorInitials: state.user.initials,
      authorColor: state.user.avatarColor,
      timeAgo: 'Baru saja',
      genre: genre || 'Fiksi',
      bookId: bookId || BOOKS[0].id,
      title: title.trim(),
      content: content.trim(),
      hasSpoiler: Boolean(hasSpoiler),
      likes: 0,
      likedByMe: false,
      comments: [],
    };
    setState((prev) => ({
      ...prev,
      communityPosts: [item, ...prev.communityPosts],
    }));
    showToast('Diskusi komunitas berhasil diterbitkan.');
    return true;
  };

  const likeCandidate = (readerId) => {
    if (!requireAuth('Masuk untuk menyukai dan mencocokkan teman baca.')) return { matched: false };
    const reader = READERS.find((r) => r.id === readerId);
    if (!reader) return { matched: false };
    // High-compatibility candidates match immediately for engaging demo UX
    const isMatch = reader.compatibility >= 85 || !state.likedCandidateIds.includes(readerId);
    setState((prev) => {
      const likedCandidateIds = prev.likedCandidateIds.includes(readerId)
        ? prev.likedCandidateIds
        : [...prev.likedCandidateIds, readerId];
      const matchedIds =
        isMatch && !prev.matchedIds.includes(readerId)
          ? [...prev.matchedIds, readerId]
          : prev.matchedIds;
      const messages =
        isMatch && !prev.messages[readerId]
          ? {
              ...prev.messages,
              [readerId]: [
                {
                  id: `m-welcome-${Date.now()}`,
                  sender: 'partner',
                  text: `Hai ${prev.user.name.split(' ')[0]}! Senang kita match di TautBaca. Aku lagi baca buku favorit nih, mau mulai baca bareng?`,
                  time: 'Baru saja',
                },
              ],
            }
          : prev.messages;
      return { ...prev, likedCandidateIds, matchedIds, messages };
    });
    return { matched: isMatch, reader };
  };

  const skipCandidate = (readerId) => {
    if (!requireAuth('Masuk untuk menggunakan fitur Matching Teman.')) return;
    setState((prev) => ({
      ...prev,
      skippedCandidateIds: prev.skippedCandidateIds.includes(readerId)
        ? prev.skippedCandidateIds
        : [...prev.skippedCandidateIds, readerId],
    }));
  };

  const resetMatchingDeck = () => {
    setState((prev) => ({
      ...prev,
      skippedCandidateIds: [],
    }));
    showToast('Daftar rekomendasi teman baca disegarkan.', 'info');
  };

  const sendMessage = (partnerId, text) => {
    if (!requireAuth('Masuk untuk mengirim pesan ke teman baca.')) return false;
    if (!text.trim()) return false;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    setState((prev) => ({
      ...prev,
      messages: {
        ...prev.messages,
        [partnerId]: [
          ...(prev.messages[partnerId] || []),
          {
            id: `m-${Date.now()}`,
            sender: 'me',
            text: text.trim(),
            time: `${hh}:${mm}`,
          },
        ],
      },
    }));
    return true;
  };

  const startReadTogether = ({ partnerId, bookId, dailyTarget = 20 }) => {
    if (!requireAuth('Masuk untuk mengajak teman membaca bareng.')) return null;
    const book = BOOKS.find((b) => b.id === bookId);
    const partner = READERS.find((r) => r.id === partnerId);
    if (!book || !partner) return null;

    const existing = state.readTogetherSessions.find(
      (s) => s.bookId === bookId && s.partnerId === partnerId
    );
    if (existing) {
      showToast(`Kamu sudah punya sesi Baca Bareng ${book.title} dengan ${partner.name}.`, 'info');
      return existing;
    }

    const session = {
      id: `rt-${Date.now()}`,
      bookId: book.id,
      partnerId: partner.id,
      partnerName: partner.name,
      partnerInitials: partner.initials,
      partnerColor: partner.avatarColor,
      totalPages: book.pages,
      myPage: 0,
      partnerPage: 0,
      dailyTarget: Number(dailyTarget) || 20,
      weeklyTarget: (Number(dailyTarget) || 20) * 7,
      myTodayPages: 0,
      partnerTodayPages: 0,
      sharedStreak: 0,
      startedAt: 'Hari ini',
      status: 'Aktif',
      notes: [],
    };

    setState((prev) => ({
      ...prev,
      readTogetherSessions: [session, ...prev.readTogetherSessions],
      matchedIds: prev.matchedIds.includes(partnerId)
        ? prev.matchedIds
        : [...prev.matchedIds, partnerId],
    }));
    showToast(`Sesi Baca Bareng "${book.title}" bersama ${partner.name} dimulai!`);
    return session;
  };

  const updateReadProgress = (sessionId, newPage) => {
    if (!requireAuth('Masuk untuk memperbarui progres & shared streak.')) return;
    setState((prev) => {
      let increasedShared = false;
      let hitTargetToday = false;
      let deltaGlobal = 0;

      const readTogetherSessions = prev.readTogetherSessions.map((s) => {
        if (s.id !== sessionId) return s;
        const clamped = Math.max(0, Math.min(s.totalPages, Number(newPage)));
        const delta = Math.max(0, clamped - s.myPage);
        deltaGlobal = delta;
        const nextMyToday = s.myTodayPages + delta;
        const wasBothMet =
          s.myTodayPages >= s.dailyTarget && s.partnerTodayPages >= s.dailyTarget;
        const isBothMet =
          nextMyToday >= s.dailyTarget && s.partnerTodayPages >= s.dailyTarget;

        if (!wasBothMet && isBothMet) {
          increasedShared = true;
        }
        if (s.myTodayPages < s.dailyTarget && nextMyToday >= s.dailyTarget) {
          hitTargetToday = true;
        }

        return {
          ...s,
          myPage: clamped,
          myTodayPages: nextMyToday,
          sharedStreak: !wasBothMet && isBothMet ? s.sharedStreak + 1 : s.sharedStreak,
        };
      });

      const nextTodayPages = prev.todayPagesRead + deltaGlobal;
      const prevMet = prev.todayPagesRead >= prev.user.dailyTarget;
      const nowMet = nextTodayPages >= prev.user.dailyTarget;
      const nextStreak = !prevMet && nowMet ? prev.individualStreak + 1 : prev.individualStreak;

      const activityDays = [...prev.activityDays];
      if (nowMet) activityDays[activityDays.length - 1] = true;

      const sharedActivityDays = [...prev.sharedActivityDays];
      if (increasedShared) sharedActivityDays[sharedActivityDays.length - 1] = true;

      if (increasedShared) {
        showToast('Luar biasa! Kamu & temanmu sama-sama capai target. Shared Streak +1!');
      } else if (hitTargetToday) {
        showToast('Target harian Baca Bareng tercapai! Menunggu temanmu menyelesaikan target.');
      } else {
        showToast('Progres halaman berhasil diperbarui.');
      }

      return {
        ...prev,
        readTogetherSessions,
        todayPagesRead: nextTodayPages,
        individualStreak: nextStreak,
        longestStreak: Math.max(prev.longestStreak, nextStreak),
        activityDays,
        sharedActivityDays,
      };
    });
  };

  const simulatePartnerProgress = (sessionId) => {
    if (!requireAuth('Masuk untuk mencoba simulasi Shared Streak.')) return;
    setState((prev) => {
      let increasedShared = false;
      const readTogetherSessions = prev.readTogetherSessions.map((s) => {
        if (s.id !== sessionId) return s;
        const needed = Math.max(10, s.dailyTarget - s.partnerTodayPages + 5);
        const nextPartnerPage = Math.min(s.totalPages, s.partnerPage + needed);
        const nextPartnerToday = s.partnerTodayPages + needed;
        const wasBothMet =
          s.myTodayPages >= s.dailyTarget && s.partnerTodayPages >= s.dailyTarget;
        const isBothMet =
          s.myTodayPages >= s.dailyTarget && nextPartnerToday >= s.dailyTarget;
        if (!wasBothMet && isBothMet) increasedShared = true;
        return {
          ...s,
          partnerPage: nextPartnerPage,
          partnerTodayPages: nextPartnerToday,
          sharedStreak: !wasBothMet && isBothMet ? s.sharedStreak + 1 : s.sharedStreak,
        };
      });
      const sharedActivityDays = [...prev.sharedActivityDays];
      if (increasedShared) sharedActivityDays[sharedActivityDays.length - 1] = true;

      showToast(
        increasedShared
          ? 'Temanmu baru menyelesaikan target! Shared Streak bertambah +1 hari.'
          : 'Temanmu baru saja memperbarui progres bacanya.'
      );
      return {
        ...prev,
        readTogetherSessions,
        sharedActivityDays,
      };
    });
  };

  const addReadNote = (sessionId, { page, text, highlight }) => {
    if (!requireAuth('Masuk untuk menambahkan catatan & highlight.')) return false;
    if (!text.trim() && !(highlight || '').trim()) return false;
    setState((prev) => ({
      ...prev,
      readTogetherSessions: prev.readTogetherSessions.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              notes: [
                {
                  id: `n-${Date.now()}`,
                  authorName: prev.user.name,
                  page: Number(page) || s.myPage,
                  text: text.trim(),
                  highlight: (highlight || '').trim(),
                  timeAgo: 'Baru saja',
                },
                ...s.notes,
              ],
            }
          : s
      ),
    }));
    showToast('Catatan & highlight berhasil disimpan.');
    return true;
  };

  const logQuickReadingPages = (pages) => {
    if (!requireAuth('Masuk untuk mencatat progres baca harianmu.')) return;
    const count = Number(pages) || 0;
    if (count <= 0) return;
    setState((prev) => {
      const nextToday = prev.todayPagesRead + count;
      const wasMet = prev.todayPagesRead >= prev.user.dailyTarget;
      const nowMet = nextToday >= prev.user.dailyTarget;
      const nextStreak = !wasMet && nowMet ? prev.individualStreak + 1 : prev.individualStreak;
      const activityDays = [...prev.activityDays];
      if (nowMet) activityDays[activityDays.length - 1] = true;
      showToast(
        !wasMet && nowMet
          ? `Selamat! Target ${prev.user.dailyTarget} halaman tercapai. Streak +1!`
          : `+${count} halaman dicatat untuk hari ini.`
      );
      return {
        ...prev,
        todayPagesRead: nextToday,
        individualStreak: nextStreak,
        longestStreak: Math.max(prev.longestStreak, nextStreak),
        activityDays,
      };
    });
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(defaultState);
    showToast('Data demo berhasil direset ke kondisi awal.', 'info');
  };

  const value = {
    ...state,
    books: BOOKS,
    readers: READERS,
    authModal,
    toast,
    showToast,
    requireAuth,
    closeAuthModal,
    login,
    register,
    logout,
    updateProfile,
    toggleSaveBook,
    markBookFinished,
    toggleLikePost,
    toggleSavePost,
    addPostComment,
    createPost,
    toggleLikeCommunity,
    addCommunityComment,
    createCommunityPost,
    likeCandidate,
    skipCandidate,
    resetMatchingDeck,
    sendMessage,
    startReadTogether,
    updateReadProgress,
    simulatePartnerProgress,
    addReadNote,
    logQuickReadingPages,
    resetDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp harus digunakan di dalam AppProvider');
  return ctx;
}
