import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  MessageSquarePlus,
  MessageSquare,
  FolderKanban,
  Palette,
} from 'lucide-react';

const TABS = ['All', 'Artifacts', 'Chats', 'Projects', 'Sessions', 'Tasks', 'Scheduled'];

export function SearchModal({
  open,
  onClose,
  conversations,
  artifacts,
  projects,
  onSelectConversation,
  onOpenArtifact,
  onOpenProject,
  onNewChat,
}) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveTab('All');
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        if (document.activeElement === inputRef.current && query.length > 0) return;
        const idx = TABS.indexOf(activeTab);
        const next = e.key === 'ArrowRight' ? (idx + 1) % TABS.length : (idx - 1 + TABS.length) % TABS.length;
        setActiveTab(TABS[next]);
      } else if (e.key === 'Tab' && !e.shiftKey) {
        e.preventDefault();
        onNewChat();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, activeTab, query, onClose, onNewChat]);

  if (!open) return null;

  const q = query.trim().toLowerCase();

  const matchingArtifacts = (activeTab === 'All' || activeTab === 'Artifacts')
    ? artifacts.filter((a) => !q || (a.title || '').toLowerCase().includes(q) || (a.type || '').toLowerCase().includes(q))
    : [];

  const matchingChats = (activeTab === 'All' || activeTab === 'Chats' || activeTab === 'Sessions')
    ? conversations.filter((c) => !q || (c.title || '').toLowerCase().includes(q))
    : [];

  const matchingProjects = (activeTab === 'All' || activeTab === 'Projects')
    ? projects.filter((p) => !q || (p.name || '').toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q))
    : [];

  const recents = [
    ...matchingArtifacts.slice(0, 3).map((a) => ({
      kind: 'artifact',
      id: `art-${a.id}`,
      title: a.title || 'Untitled artifact',
      meta: a.type || 'Artifact',
      item: a,
    })),
    ...matchingChats.slice(0, 5).map((c) => ({
      kind: 'chat',
      id: `chat-${c.id}`,
      title: c.title || 'New conversation',
      meta: 'Chat',
      item: c,
    })),
    ...matchingProjects.slice(0, 3).map((p) => ({
      kind: 'project',
      id: `proj-${p.id}`,
      title: p.name,
      meta: 'Project',
      item: p,
    })),
  ].slice(0, 8);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-start justify-center pt-[10vh] px-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[780px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-2xl overflow-hidden animate-modalPop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search header */}
        <div className="flex items-center px-5 pt-4 pb-3">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="flex-1 bg-transparent text-[16px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            onClick={onClose}
            title="Close"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category tabs */}
        <div className="flex items-center gap-1 px-5 pb-3 border-b border-[var(--border-subtle)] overflow-x-auto no-scrollbar">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors ${
                activeTab === tab
                  ? 'bg-[var(--bg-surface-hover)] text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]/50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Results body */}
        <div className="max-h-[420px] overflow-y-auto px-3 py-3 space-y-4">
          {/* Recents */}
          <div>
            <div className="px-2.5 pb-1.5 text-[12px] text-[var(--text-muted)]">Recents</div>
            {recents.length === 0 ? (
              <div className="px-2.5 py-6 text-center text-[13px] text-[var(--text-muted)]">
                No matching items found.
              </div>
            ) : (
              <div className="space-y-0.5">
                {recents.map((entry) => (
                  <button
                    key={entry.id}
                    onClick={() => {
                      if (entry.kind === 'chat') onSelectConversation(entry.item.id);
                      else if (entry.kind === 'artifact') onOpenArtifact(entry.item);
                      else onOpenProject(entry.item);
                      onClose();
                    }}
                    className="w-full flex items-center gap-3 px-2.5 py-2.5 rounded-lg hover:bg-[var(--bg-surface-hover)] transition-colors text-left"
                  >
                    {entry.kind === 'artifact' && <Palette className="w-4 h-4 text-[#A78BFA] shrink-0" />}
                    {entry.kind === 'chat' && <MessageSquare className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />}
                    {entry.kind === 'project' && <FolderKanban className="w-4 h-4 text-[var(--accent)] shrink-0" />}
                    <span className="text-[14px] font-medium text-[var(--text-primary)] truncate">
                      {entry.title}
                    </span>
                    <span className="text-[13px] text-[var(--text-muted)] shrink-0">
                      · {entry.meta}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div>
            <div className="px-2.5 pb-1.5 text-[12px] text-[var(--text-muted)]">Actions</div>
            <button
              onClick={() => {
                onNewChat();
                onClose();
              }}
              className="w-full flex items-center gap-3 px-2.5 py-2.5 rounded-lg bg-[var(--bg-surface-hover)]/80 hover:bg-[var(--bg-surface-hover)] transition-colors text-left"
            >
              <MessageSquarePlus className="w-4 h-4 text-[var(--text-primary)] shrink-0" />
              <span className="text-[14px] font-medium text-[var(--text-primary)]">New chat</span>
            </button>
          </div>
        </div>

        {/* Footer keyboard hints */}
        <div className="flex items-center justify-between px-5 py-2.5 border-t border-[var(--border-subtle)] text-[12px] text-[var(--text-muted)]">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              Close
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface-hover)] text-[var(--text-secondary)] font-mono text-[11px]">Esc</kbd>
            </span>
            <span className="flex items-center gap-1.5">
              Change type
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface-hover)] text-[var(--text-secondary)] font-mono text-[11px]">←</kbd>
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface-hover)] text-[var(--text-secondary)] font-mono text-[11px]">→</kbd>
            </span>
            <span className="flex items-center gap-1.5">
              Filters
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface-hover)] text-[var(--text-secondary)] font-mono text-[11px]">/</kbd>
            </span>
          </div>
          <span className="flex items-center gap-1.5">
            Compose
            <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface-hover)] text-[var(--text-secondary)] font-mono text-[11px]">Tab</kbd>
          </span>
        </div>
      </div>
    </div>
  );
}
