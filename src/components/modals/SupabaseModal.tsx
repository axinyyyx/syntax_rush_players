import React, { useState } from 'react';
import { Check, Cloud, Copy, Trash2, X } from 'lucide-react';
import { useGame } from '../../context/GameContext';

const SUPABASE_SQL_SCHEMA = `create table if not exists public.syntax_rush_players (
  username_key text primary key,
  callsign text not null,
  password_hash text not null default '',
  total_score integer not null default 0,
  best_wpm numeric(6,1) not null default 0,
  best_accuracy numeric(5,1) not null default 100.0,
  best_streak integer not null default 0,
  cleared_count integer not null default 0,
  stars_total integer not null default 0,
  rank_rp integer not null default 0,
  progress_json jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.syntax_rush_players enable row level security;
create policy "Public read" on public.syntax_rush_players for select using (true);
create policy "Public insert" on public.syntax_rush_players for insert with check (true);
create policy "Public update" on public.syntax_rush_players for update using (true);`;

export function SupabaseModal() {
  const { activeModal, setActiveModal, supabase, progress, isGuestSession } = useGame();
  const [url, setUrl] = useState(supabase.config.url);
  const [anonKey, setAnonKey] = useState(supabase.config.anonKey);
  const [copied, setCopied] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  if (activeModal !== 'supabase') return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    supabase.saveConfig({ url, anonKey });
    setStatusMsg('Supabase configuration saved.');
    if (!isGuestSession && url.trim() && anonKey.trim()) {
      await supabase.upsertProfile(progress);
    }
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setStatusMsg('Copy failed — select and copy SQL manually.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ backgroundColor: 'color-mix(in srgb, var(--bg-base) 72%, rgba(0,0,0,0.45))' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="supabase-modal-title"
    >
      <div className="neu-raised rounded-2xl w-full max-w-2xl max-h-[90vh] p-5 sm:p-6 flex flex-col gap-4 overflow-y-auto">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Cloud className="w-5 h-5" style={{ color: 'var(--cyber-cyan)' }} />
            <h2 id="supabase-modal-title" className="font-display text-lg font-bold">
              Supabase Cloud Sync & Leaderboard
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setActiveModal(null)}
            aria-label="Close Supabase setup"
            className="neu-keycap rounded-xl p-2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="neu-inset rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            <span className="font-semibold">Connection Source: </span>
            <span
              className="font-code font-bold"
              style={{
                color: supabase.isConfigured ? 'var(--neon-green)' : 'var(--text-muted)',
              }}
            >
              {supabase.configSource === 'env'
                ? 'Environment Variables (Vercel / .env)'
                : supabase.configSource === 'local'
                  ? 'Browser Local Override'
                  : 'Not Configured'}
            </span>
          </div>
          <span className="font-code text-[11px]" style={{ color: 'var(--text-muted)' }}>
            Vercel Env: VITE_SUPABASE_URL &amp; VITE_SUPABASE_ANON_KEY
          </span>
        </div>

        <form onSubmit={handleSave} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5 text-xs font-semibold">
            <span style={{ color: 'var(--text-muted)' }}>Supabase Project URL</span>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://your-project.supabase.co"
              className="neu-input rounded-xl px-4 py-2.5 text-xs font-code min-h-[42px]"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-semibold">
            <span style={{ color: 'var(--text-muted)' }}>Supabase Publishable Anon Key</span>
            <input
              type="password"
              value={anonKey}
              onChange={(e) => setAnonKey(e.target.value)}
              placeholder="eyJhbGciOi..."
              className="neu-input rounded-xl px-4 py-2.5 text-xs font-code min-h-[42px]"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="neu-keycap rounded-xl px-4 py-2 text-xs font-bold cursor-pointer min-h-[40px]"
                style={{ color: 'var(--accent-primary)' }}
              >
                Save & Connect
              </button>
              {supabase.isConfigured && (
                <button
                  type="button"
                  onClick={() => {
                    supabase.clearConfig();
                    setUrl('');
                    setAnonKey('');
                    setStatusMsg('Disconnected from Supabase Cloud.');
                  }}
                  className="neu-keycap rounded-xl px-3 py-2 text-xs font-semibold flex items-center gap-1.5 cursor-pointer min-h-[40px]"
                  style={{ color: 'var(--laser-pink)' }}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Disconnect</span>
                </button>
              )}
            </div>

            {supabase.lastSyncAt && (
              <span className="text-xs font-code" style={{ color: 'var(--neon-green)' }}>
                Last synced {supabase.lastSyncAt}
              </span>
            )}
          </div>
        </form>

        {statusMsg && (
          <p className="text-xs font-semibold" style={{ color: 'var(--neon-green)' }}>
            {statusMsg}
          </p>
        )}
        {supabase.syncError && (
          <p className="text-xs font-semibold" style={{ color: 'var(--laser-pink)' }}>
            {supabase.syncError}
          </p>
        )}

        {/* Copyable PostgreSQL Schema */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
              Required PostgreSQL Schema (public.syntax_rush_players)
            </span>
            <button
              type="button"
              onClick={handleCopySql}
              className="neu-keycap rounded-lg px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy SQL'}</span>
            </button>
          </div>
          <pre className="neu-inset rounded-xl p-3.5 font-code text-[11px] leading-relaxed overflow-x-auto">
            {SUPABASE_SQL_SCHEMA}
          </pre>
        </div>
      </div>
    </div>
  );
}
