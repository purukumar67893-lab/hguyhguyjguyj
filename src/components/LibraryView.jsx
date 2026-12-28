import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  ChevronDown,
  LayoutGrid,
  List,
  ListFilter,
  FileText,
  Presentation,
  Table2,
  Palette,
  Shapes,
  MessageSquare,
  Code2,
} from 'lucide-react';

const MAKE_ITEMS = [
  {
    id: 'docs',
    label: 'Docs',
    bg: 'bg-[#1D4E89] hover:bg-[#245C9E]',
    iconColor: 'text-[#BFE0FF]',
    icon: FileText,
    prompt: 'Write a structured, well-formatted document outline on: ',
  },
  {
    id: 'slides',
    label: 'Slides',
    bg: 'bg-[#7A3516] hover:bg-[#8E3F1C]',
    iconColor: 'text-[#FBD0B9]',
    icon: Presentation,
    prompt: 'Create a 6-slide presentation deck (with speaker notes) about: ',
  },
  {
    id: 'sheets',
    label: 'Sheets',
    bg: 'bg-[#1B5E20] hover:bg-[#227127]',
    iconColor: 'text-[#C8F3C5]',
    icon: Table2,
    prompt: 'Design a clean markdown spreadsheet table with formulas/totals for: ',
  },
  {
    id: 'design',
    label: 'Design',
    bg: 'bg-[#4E3188] hover:bg-[#5B3B9D]',
    iconColor: 'text-[#DDD0FF]',
    icon: Palette,
    prompt: 'Create an interactive HTML/CSS UI design prototype for: ',
  },
  {
    id: 'whiteboard',
    label: 'Whiteboard',
    bg: 'bg-[#7A2048] hover:bg-[#8E2755]',
    iconColor: 'text-[#FCD0E2]',
    icon: Shapes,
    prompt: 'Create a clear Mermaid flowchart and architecture sketch for: ',
  },
];

function formatRelative(dateStr) {
  if (!dateStr) return 'Recently';
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export function LibraryView({
  artifacts,
  conversations,
  onSelectConversation,
  onOpenArtifact,
  onStartFromPrompt,
}) {
  const [activeTab, setActiveTab] = useState('Artifacts'); // 'Recents' | 'Artifacts' | 'Chats'
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [typeFilter, setTypeFilter] = useState('All');
  const [showTypeMenu, setShowTypeMenu] = useState(false);
  const [showNewMenu, setShowNewMenu] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const q = searchQuery.trim().toLowerCase();

  const filteredArtifacts = artifacts.filter((a) => {
    if (typeFilter !== 'All' && (a.type || '').toLowerCase() !== typeFilter.toLowerCase()) return false;
    if (!q) return true;
    return (a.title || '').toLowerCase().includes(q) || (a.type || '').toLowerCase().includes(q);
  });

  const filteredChats = conversations.filter((c) => {
    if (!q) return true;
    return (c.title || '').toLowerCase().includes(q);
  });

  const itemsToShow =
    activeTab === 'Artifacts'
      ? filteredArtifacts.map((a) => ({ kind: 'artifact', key: `a-${a.id}`, title: a.title || 'Untitled artifact', subtitle: formatRelative(a.created_at), type: a.type || 'code', raw: a }))
      : activeTab === 'Chats'
      ? filteredChats.map((c) => ({ kind: 'chat', key: `c-${c.id}`, title: c.title || 'New conversation', subtitle: formatRelative(c.updated_at || c.created_at), type: 'chat', raw: c }))
      : [
          ...filteredArtifacts.map((a) => ({ kind: 'artifact', key: `a-${a.id}`, title: a.title || 'Untitled artifact', subtitle: formatRelative(a.created_at), type: a.type || 'code', raw: a })),
          ...filteredChats.map((c) => ({ kind: 'chat', key: `c-${c.id}`, title: c.title || 'New conversation', subtitle: formatRelative(c.updated_at || c.created_at), type: 'chat', raw: c })),
        ].slice(0, 24);

  const uniqueTypes = ['All', ...Array.from(new Set(artifacts.map((a) => a.type).filter(Boolean)))];

  return (
    <div className="h-full overflow-y-auto px-8 lg:px-14 py-9">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
          <h1 className="font-serif-display text-[32px] font-medium text-[var(--text-primary)]">
            Your library
          </h1>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] w-full sm:w-[270px]">
            <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            <input
              ref={searchRef}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search"
              className="flex-1 bg-transparent text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none min-w-0"
            />
            <span className="hidden sm:flex items-center gap-0.5 text-[11px] text-[var(--text-muted)] shrink-0">
              <kbd className="px-1 py-0.5 rounded bg-[var(--bg-surface-hover)] font-mono">Ctrl</kbd>
              <kbd className="px-1 py-0.5 rounded bg-[var(--bg-surface-hover)] font-mono">F</kbd>
            </span>
          </div>
        </div>

        {/* Sub-nav tabs & right controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-3 mb-7">
          <div className="flex items-center gap-6">
            {['Recents', 'Artifacts', 'Chats'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative pb-3 -mb-3.5 text-[14px] transition-colors whitespace-nowrap ${
                  activeTab === tab
                    ? 'text-[var(--text-primary)] font-medium border-b-2 border-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 relative">
            {/* Type filter */}
            <div className="relative">
              <button
                onClick={() => setShowTypeMenu((v) => !v)}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors whitespace-nowrap"
              >
                <span>{typeFilter === 'All' ? 'Type' : typeFilter}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {showTypeMenu && (
                <div className="absolute right-0 top-9 z-30 w-36 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xl py-1">
                  {uniqueTypes.map((t) => (
                    <button
                      key={t}
                      onClick={() => { setTypeFilter(t); setShowTypeMenu(false); }}
                      className="w-full text-left px-3 py-1.5 text-xs text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setTypeFilter('All')}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors whitespace-nowrap"
            >
              <span>Anyone</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {/* Grid/List toggle */}
            <div className="flex items-center p-0.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <button
                onClick={() => setViewMode('grid')}
                title="Grid view"
                className={`p-1.5 rounded-md transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[var(--bg-surface-hover)] text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                title="List view"
                className={`p-1.5 rounded-md transition-colors ${
                  viewMode === 'list'
                    ? 'bg-[var(--bg-surface-hover)] text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              onClick={() => setTypeFilter('All')}
              title="Reset filters"
              className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
            >
              <ListFilter className="w-4 h-4" />
            </button>

            <div className="relative">
              <button
                onClick={() => setShowNewMenu((v) => !v)}
                className="flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-[13px] font-medium bg-[var(--cta-bg)] text-[var(--cta-text)] hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <span>New</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {showNewMenu && (
                <div className="absolute right-0 top-10 z-30 w-44 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xl py-1">
                  {MAKE_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setShowNewMenu(false);
                        onStartFromPrompt(item.prompt);
                      }}
                      className="w-full text-left px-3 py-2 text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] flex items-center gap-2"
                    >
                      <item.icon className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
                      <span>New {item.label.toLowerCase()}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Make something new row */}
        <section className="mb-10">
          <h2 className="text-[13px] font-medium text-[var(--text-secondary)] mb-3">
            Make something new
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {MAKE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onStartFromPrompt(item.prompt)}
                  className="text-left group"
                >
                  <div
                    className={`h-[96px] rounded-xl ${item.bg} flex items-center justify-center transition-transform duration-150 group-hover:-translate-y-0.5 relative overflow-hidden`}
                  >
                    <Icon className={`w-8 h-8 ${item.iconColor} relative z-10`} strokeWidth={1.7} />
                    <div
                      className="absolute inset-0 opacity-15 pointer-events-none"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.4) 0%, transparent 55%)',
                      }}
                    />
                  </div>
                  <div className="mt-2 text-[13.5px] font-medium text-[var(--text-primary)]">
                    {item.label}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Saved items */}
        <section className="pb-12">
          {itemsToShow.length === 0 ? (
            <div className="py-16 text-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/40">
              <p className="text-[14.5px] text-[var(--text-secondary)]">
                {activeTab === 'Artifacts'
                  ? 'No saved artifacts yet. Start a chat or pick a template above to generate code, documents, or designs.'
                  : 'No items match your current filter.'}
              </p>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {itemsToShow.map((entry) => (
                <button
                  key={entry.key}
                  onClick={() =>
                    entry.kind === 'artifact'
                      ? onOpenArtifact(entry.raw)
                      : onSelectConversation(entry.raw.id)
                  }
                  className="text-left group"
                >
                  <div className="h-[168px] rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] group-hover:border-[var(--border-strong)] p-4 flex flex-col justify-between overflow-hidden transition-colors">
                    {entry.kind === 'artifact' ? (
                      <div className="w-full h-full rounded-lg bg-[#1A1C22] border border-white/10 p-3 text-left overflow-hidden">
                        <div className="flex items-center gap-1.5 text-[11px] text-[#9BA3B4] mb-2">
                          <Code2 className="w-3.5 h-3.5" />
                          <span className="truncate">{entry.type}</span>
                        </div>
                        <pre className="text-[10px] leading-relaxed text-[#CBD5E1] font-mono opacity-80 whitespace-pre-wrap line-clamp-5">
                          {(entry.raw.content || '').slice(0, 260)}
                        </pre>
                      </div>
                    ) : (
                      <div className="w-full h-full rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-3.5 flex flex-col justify-between">
                        <MessageSquare className="w-5 h-5 text-[var(--accent)]" />
                        <p className="text-[12.5px] text-[var(--text-secondary)] line-clamp-2">
                          {entry.raw.message_count || 0} messages in this conversation
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="mt-2.5 text-[14px] font-medium text-[var(--text-primary)] truncate">
                    {entry.title}
                  </div>
                  <div className="text-[12.5px] text-[var(--text-muted)] tabular-nums">
                    {entry.subtitle}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
              {itemsToShow.map((entry) => (
                <button
                  key={entry.key}
                  onClick={() =>
                    entry.kind === 'artifact'
                      ? onOpenArtifact(entry.raw)
                      : onSelectConversation(entry.raw.id)
                  }
                  className="w-full flex items-center justify-between py-3 px-2 hover:bg-[var(--bg-surface-hover)]/60 transition-colors text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {entry.kind === 'artifact' ? (
                      <Code2 className="w-4 h-4 text-[#A78BFA] shrink-0" />
                    ) : (
                      <MessageSquare className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />
                    )}
                    <span className="text-[14px] font-medium text-[var(--text-primary)] truncate">
                      {entry.title}
                    </span>
                    <span className="text-[12px] text-[var(--text-muted)] shrink-0">
                      · {entry.type}
                    </span>
                  </div>
                  <span className="text-[12.5px] text-[var(--text-muted)] shrink-0 tabular-nums ml-4">
                    {entry.subtitle}
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
