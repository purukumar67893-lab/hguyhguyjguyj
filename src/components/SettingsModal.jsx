import React, { useState, useEffect } from 'react';
import { X, Sun, Moon, Download, Check } from 'lucide-react';

export function SettingsModal({
  open,
  onClose,
  user,
  onSaveProfile,
  customInstructions,
  onSaveCustomInstructions,
  isDark,
  onToggleTheme,
}) {
  const [tab, setTab] = useState('profile');
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [instructions, setInstructions] = useState(customInstructions || '');
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    if (open) {
      setName(user?.name || '');
      setEmail(user?.email || '');
      setInstructions(customInstructions || '');
      setSavedNotice('');
    }
  }, [open, user, customInstructions]);

  if (!open) return null;

  const showSaved = (msg) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(''), 2000);
  };

  const handleSave = async () => {
    if (tab === 'profile') {
      await onSaveProfile({ name: name.trim() || 'User', email: email.trim() || 'user@example.com' });
      showSaved('Profile saved');
    } else if (tab === 'instructions') {
      await onSaveCustomInstructions(instructions);
      showSaved('Instructions saved');
    }
  };

  const handleExport = () => {
    window.location.href = '/api/export/full-data';
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-2xl overflow-hidden animate-modalPop flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between">
          <h2 className="font-serif-display text-[22px] text-[var(--text-primary)]">Settings</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-1 min-h-0 flex-col sm:flex-row">
          <div className="sm:w-44 border-b sm:border-b-0 sm:border-r border-[var(--border-subtle)] p-2.5 flex sm:flex-col gap-1 shrink-0">
            {[
              { id: 'profile', label: 'Profile' },
              { id: 'instructions', label: 'Instructions' },
              { id: 'appearance', label: 'Appearance' },
              { id: 'data', label: 'Data' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`text-left px-3 py-2 rounded-lg text-[13.5px] transition-colors whitespace-nowrap ${
                  tab === t.id
                    ? 'bg-[var(--bg-surface-hover)] text-[var(--text-primary)] font-medium'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]/60'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            {tab === 'profile' && (
              <>
                <div>
                  <label className="block text-[12.5px] font-medium text-[var(--text-secondary)] mb-1">
                    Display name
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[14px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="block text-[12.5px] font-medium text-[var(--text-secondary)] mb-1">
                    Email
                  </label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[14px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
              </>
            )}

            {tab === 'instructions' && (
              <div>
                <label className="block text-[12.5px] font-medium text-[var(--text-secondary)] mb-1">
                  Custom instructions
                </label>
                <p className="text-[12.5px] text-[var(--text-muted)] mb-2.5">
                  Applied to every new response to match your tone, format, and preferences.
                </p>
                <textarea
                  rows={6}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Be concise, use clear headings, and explain trade-offs…"
                  className="w-full px-3 py-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[14px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] resize-none"
                />
              </div>
            )}

            {tab === 'appearance' && (
              <div>
                <div className="text-[13px] font-medium text-[var(--text-secondary)] mb-3">
                  Color theme
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => { if (!isDark) onToggleTheme(); }}
                    className={`p-4 rounded-xl border text-left transition-colors ${
                      isDark
                        ? 'border-[var(--accent)] bg-[var(--bg-surface-hover)]'
                        : 'border-[var(--border-subtle)] hover:bg-[var(--bg-surface-hover)]'
                    }`}
                  >
                    <Moon className="w-4 h-4 text-[var(--text-primary)] mb-2" />
                    <div className="text-[14px] font-medium text-[var(--text-primary)]">Dark</div>
                    <div className="text-[12px] text-[var(--text-muted)]">Warm charcoal canvas</div>
                  </button>
                  <button
                    onClick={() => { if (isDark) onToggleTheme(); }}
                    className={`p-4 rounded-xl border text-left transition-colors ${
                      !isDark
                        ? 'border-[var(--accent)] bg-[var(--bg-surface-hover)]'
                        : 'border-[var(--border-subtle)] hover:bg-[var(--bg-surface-hover)]'
                    }`}
                  >
                    <Sun className="w-4 h-4 text-[var(--text-primary)] mb-2" />
                    <div className="text-[14px] font-medium text-[var(--text-primary)]">Light</div>
                    <div className="text-[12px] text-[var(--text-muted)]">Warm paper canvas</div>
                  </button>
                </div>
              </div>
            )}

            {tab === 'data' && (
              <div className="space-y-3">
                <p className="text-[13.5px] text-[var(--text-secondary)]">
                  Download a full JSON export of your conversations, messages, projects, and saved artifacts.
                </p>
                <button
                  onClick={handleExport}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--bg-surface-hover)] hover:bg-[var(--border-strong)]/60 text-[13.5px] font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Export all data
                </button>
              </div>
            )}
          </div>
        </div>

        {(tab === 'profile' || tab === 'instructions') && (
          <div className="px-6 py-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between">
            <div className="text-[13px] text-[var(--accent)] flex items-center gap-1.5">
              {savedNotice && <><Check className="w-4 h-4" /> {savedNotice}</>}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg text-[13px] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)]"
              >
                Close
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-1.5 rounded-lg text-[13px] font-medium bg-[var(--cta-bg)] text-[var(--cta-text)] hover:opacity-90"
              >
                Save changes
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
