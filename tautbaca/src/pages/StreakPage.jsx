import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  BookOpen,
  CheckCircle2,
  Flame,
  Plus,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import { useApp } from '../context/AppContext';

const DAY_LABELS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

export default function StreakPage() {
  const {
    user,
    books,
    individualStreak,
    longestStreak,
    todayPagesRead,
    activityDays,
    sharedActivityDays,
    readTogetherSessions,
    reminderEnabled,
    reminderTime,
    logQuickReadingPages,
    updateProfile,
    simulatePartnerProgress,
  } = useApp();

  const [calendarMode, setCalendarMode] = useState('individual');
  const pct = Math.min(100, Math.round((todayPagesRead / user.dailyTarget) * 100));
  const dailyDone = todayPagesRead >= user.dailyTarget;
  const bestShared = Math.max(0, ...readTogetherSessions.map((s) => s.sharedStreak));
  const daysToShow = calendarMode === 'individual' ? activityDays : sharedActivityDays;

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange-600">
              Konsistensi Membaca
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown-900 mt-0.5">
              Streak & Shared Streak
            </h1>
            <p className="text-sm text-brown-600 mt-1">
              Shared Streak bertambah otomatis setiap kali kamu dan teman bacamu sama-sama memenuhi
              target harian.
            </p>
          </div>
          <Link to="/read-together">
            <Button variant="outline" size="md" leftIcon={<BookOpen className="w-4 h-4" />}>
              Buka Baca Bareng
            </Button>
          </Link>
        </div>

        {/* Hero Streak Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Individual Streak */}
          <div className="bg-white border border-cream-300 rounded-3xl p-6 shadow-paper space-y-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-200 text-orange-600 inline-flex items-center justify-center">
                  <Flame className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brown-500">
                    Streak Individu
                  </p>
                  <h2 className="font-serif text-3xl font-bold text-brown-900">
                    {individualStreak} Hari
                  </h2>
                </div>
              </div>
              <Badge tone="neutral" icon={<Trophy className="w-3.5 h-3.5 text-semantic-warning" />}>
                Terbaik: {longestStreak}h
              </Badge>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                <span className="text-brown-700">Target baca hari ini</span>
                <span className={dailyDone ? 'text-semantic-success' : 'text-orange-600'}>
                  {todayPagesRead} / {user.dailyTarget} hlm ({pct}%)
                </span>
              </div>
              <div className="h-3 rounded-full bg-cream-200 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    dailyDone ? 'bg-semantic-success' : 'bg-orange-500'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>

            <div className="pt-2 border-t border-cream-200 space-y-2.5">
              <p className="text-xs font-semibold text-brown-600">Catat cepat halaman hari ini:</p>
              <div className="flex flex-wrap gap-2">
                {[5, 10, 25].map((num) => (
                  <Button
                    key={num}
                    variant="outline"
                    size="sm"
                    leftIcon={<Plus className="w-3.5 h-3.5" />}
                    onClick={() => logQuickReadingPages(num)}
                  >
                    {num} hlm
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Shared Streak Highlight */}
          <div className="bg-brown-900 text-cream-50 rounded-3xl p-6 shadow-paper-md space-y-5 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-orange-500 text-cream-50 inline-flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-cream-300">
                    Shared Streak Tertinggi
                  </p>
                  <h2 className="font-serif text-3xl font-bold text-cream-50">
                    {bestShared} Hari
                  </h2>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-200 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" /> {readTogetherSessions.length} sesi aktif
              </span>
            </div>

            <p className="text-sm text-cream-200 leading-relaxed">
              Setiap pasangan Baca Bareng punya penghitung Shared Streak sendiri. Pastikan kalian
              berdua mencapai target halaman sebelum hari berganti!
            </p>

            <div className="flex items-center justify-between pt-3 border-t border-brown-700">
              <div className="flex -space-x-2">
                <Avatar initials={user.initials} color={user.avatarColor} size="sm" className="ring-2 ring-brown-900" />
                {readTogetherSessions.slice(0, 3).map((s) => (
                  <Avatar
                    key={s.id}
                    initials={s.partnerInitials}
                    color={s.partnerColor}
                    size="sm"
                    className="ring-2 ring-brown-900"
                  />
                ))}
              </div>
              <Link to="/read-together" className="text-xs font-semibold text-orange-200 hover:underline">
                Update progres →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Grid: Calendar + Shared Partners & Reminders */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 28-Day Activity Calendar */}
          <section className="lg:col-span-7 bg-white border border-cream-300 rounded-3xl p-5 sm:p-6 shadow-paper space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-serif text-xl font-bold text-brown-900">
                  Kalender Aktivitas (28 Hari Terakhir)
                </h3>
                <p className="text-xs text-brown-500 mt-0.5">
                  Pantau konsistensi target harianmu selama 4 minggu terakhir.
                </p>
              </div>
              <div className="inline-flex p-1 rounded-xl bg-cream-100 border border-cream-300">
                <button
                  type="button"
                  onClick={() => setCalendarMode('individual')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    calendarMode === 'individual'
                      ? 'bg-white text-brown-900 shadow-sm'
                      : 'text-brown-600'
                  }`}
                >
                  Pribadi
                </button>
                <button
                  type="button"
                  onClick={() => setCalendarMode('shared')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    calendarMode === 'shared'
                      ? 'bg-white text-brown-900 shadow-sm'
                      : 'text-brown-600'
                  }`}
                >
                  Shared
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2 text-center">
              {DAY_LABELS.map((d) => (
                <div key={d} className="text-[11px] font-bold text-brown-400 uppercase pb-1">
                  {d}
                </div>
              ))}
              {daysToShow.map((active, idx) => {
                const isToday = idx === daysToShow.length - 1;
                return (
                  <div
                    key={idx}
                    title={`Hari ke-${idx + 1}: ${active ? 'Target tercapai' : 'Belum tercapai'}`}
                    className={[
                      'aspect-square rounded-xl flex items-center justify-center text-xs font-bold border transition-all',
                      active
                        ? calendarMode === 'individual'
                          ? 'bg-orange-500 text-cream-50 border-orange-600/30'
                          : 'bg-semantic-success text-cream-50 border-semantic-success'
                        : 'bg-cream-100 text-brown-400 border-cream-200',
                      isToday ? 'ring-2 ring-brown-900 ring-offset-2 ring-offset-white' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {active ? <Flame className="w-4 h-4" /> : idx + 1}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-brown-600 pt-2 border-t border-cream-200">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className={`w-3 h-3 rounded-sm ${
                    calendarMode === 'individual' ? 'bg-orange-500' : 'bg-semantic-success'
                  }`}
                />
                Target tercapai
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-cream-200 border border-cream-300" />
                Belum tercapai
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm border-2 border-brown-900" />
                Hari ini
              </span>
            </div>
          </section>

          {/* Right: Shared Streak Partners + Reminders */}
          <div className="lg:col-span-5 space-y-5">
            <section className="bg-cream-100 border border-cream-300 rounded-3xl p-5 space-y-3.5">
              <h3 className="font-serif text-lg font-bold text-brown-900">
                Status Shared Streak Bersama Teman
              </h3>
              <div className="space-y-3">
                {readTogetherSessions.map((s) => {
                  const book = books.find((b) => b.id === s.bookId);
                  const meDone = s.myTodayPages >= s.dailyTarget;
                  const partnerDone = s.partnerTodayPages >= s.dailyTarget;
                  const both = meDone && partnerDone;
                  return (
                    <div
                      key={s.id}
                      className="bg-white border border-cream-300 rounded-2xl p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Avatar initials={s.partnerInitials} color={s.partnerColor} size="sm" />
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-brown-900 truncate">
                              {s.partnerName}
                            </p>
                            <p className="text-[11px] text-brown-500 truncate">
                              {book?.title}
                            </p>
                          </div>
                        </div>
                        <Badge
                          tone={both ? 'success' : 'orange'}
                          size="xs"
                          icon={<Flame className="w-3 h-3" />}
                        >
                          {s.sharedStreak} hari
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div
                          className={`px-2.5 py-1.5 rounded-lg border font-semibold flex items-center gap-1.5 ${
                            meDone
                              ? 'bg-semantic-success-bg border-semantic-success/20 text-semantic-success'
                              : 'bg-cream-50 border-cream-200 text-brown-600'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          Kamu: {s.myTodayPages}/{s.dailyTarget}
                        </div>
                        <div
                          className={`px-2.5 py-1.5 rounded-lg border font-semibold flex items-center gap-1.5 ${
                            partnerDone
                              ? 'bg-semantic-success-bg border-semantic-success/20 text-semantic-success'
                              : 'bg-cream-50 border-cream-200 text-brown-600'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          {s.partnerName.split(' ')[0]}: {s.partnerTodayPages}/{s.dailyTarget}
                        </div>
                      </div>

                      {!partnerDone && (
                        <Button
                          variant="ghost"
                          size="sm"
                          fullWidth
                          onClick={() => simulatePartnerProgress(s.id)}
                        >
                          Simulasikan {s.partnerName.split(' ')[0]} Selesai Hari Ini
                        </Button>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Reminder Settings */}
            <section className="bg-white border border-cream-300 rounded-3xl p-5 shadow-paper space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Bell className="w-4 h-4 text-orange-500" />
                  <h3 className="font-serif text-base font-bold text-brown-900">
                    Pengingat Target Harian
                  </h3>
                </div>
                <input
                  type="checkbox"
                  checked={reminderEnabled}
                  onChange={(e) => updateProfile({ reminderEnabled: e.target.checked })}
                  className="w-4 h-4 accent-orange-500 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-brown-600">
                  Ingatkan aku membaca {user.dailyTarget} halaman setiap pukul:
                </p>
                <input
                  type="time"
                  value={reminderTime}
                  disabled={!reminderEnabled}
                  onChange={(e) => updateProfile({ reminderTime: e.target.value })}
                  className="h-9 px-2.5 rounded-lg border border-cream-300 bg-cream-50 text-xs font-semibold text-brown-900 disabled:opacity-50"
                />
              </div>
            </section>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
