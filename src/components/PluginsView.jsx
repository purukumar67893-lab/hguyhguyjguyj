import React, { useState, useEffect } from 'react';
import {
  Search,
  ListFilter,
  ChevronDown,
  MoreHorizontal,
  ArrowRight,
  Plus,
  Check,
} from 'lucide-react';
import { PluginLogo, VerifiedSeal } from './icons';

const INCLUDED_PLUGINS = ['google-workspace', 'import-memory', 'morning', 'code-review'];

const POPULAR_PLUGINS = [
  { id: 'google-drive', name: 'Google Drive', desc: 'Search, read, and upload files instantly', type: 'Connector', author: 'Google' },
  { id: 'gmail', name: 'Gmail', desc: 'Draft replies, summarize threads, & search your inbox', type: 'Connector', author: 'Google' },
  { id: 'google-calendar', name: 'Google Calendar', desc: 'Manage your schedule and coordinate meetings...', type: 'Connector', author: 'Google' },
  { id: 'google-sheets', name: 'Google Sheets', desc: 'Read, analyze, and update your spreadsheets', type: 'Connector', author: 'Google' },
  { id: 'microsoft-365', name: 'Microsoft 365', desc: 'Connect your Outlook mail, calendar, and files to...', type: 'Connector', author: 'Anthropic' },
  { id: 'canva', name: 'Canva', desc: 'Search, create, autofill, and export Canva designs', type: 'Connector', author: 'Canva' },
  { id: 'slack', name: 'Slack', desc: 'Send messages, create canvases, and fetch Slack data', type: 'Connector', author: 'Slack' },
  { id: 'notion', name: 'Notion', desc: 'Connect your Notion workspace to search, update, an...', type: 'Connector', author: 'Notion' },
  { id: 'github', name: 'GitHub', desc: 'Connect your GitHub account to give Claude access t...', type: 'Connector', author: 'GitHub' },
  { id: 'google-docs', name: 'Google Docs', desc: 'Edit, comment on, and summarize your documents', type: 'Connector', author: 'Google' },
  { id: 'modal', name: 'Modal', desc: 'Train models, build agents, and serve AI applications ...', type: 'Connector', author: 'Modal Labs' },
  { id: 'runway-dev', name: 'Runway Dev', desc: 'Runway Dev helps you integrate video, image and...', type: 'Connector', author: 'Runway', note: 'No account yet? Click “Add” to sign up with Claude.' },
  { id: 'bitdefender', name: 'Bitdefender', desc: 'Bitdefender connector has a collection of free tools...', type: 'Connector', author: 'Bitdefender' },
  { id: 'taskaid', name: 'Taskaid', desc: 'Personal workspace for task management and day-...', type: 'Connector', author: 'Satria', note: 'No account yet? Click “Add” to sign up with Claude.' },
];

const NEW_PLUGINS = [
  { id: 'mailprobe', name: 'MailProbe', desc: 'Verify email addresses in real time from your assistant...', type: 'Connector & skill', author: 'Jamal Tantaoui' },
  { id: 'patchstack', name: 'Patchstack', desc: 'Connect a JS/Node project to Patchstack: check its...', type: 'Skills', author: 'Patchstack' },
  { id: 'turf', name: 'Turf', desc: 'Self-hosted, autonomous infrastructure-as-code tool,...', type: 'Local MCP server & skills', author: 'Turf LLC' },
  { id: 'human-design', name: 'Human Design', desc: 'Interfaces that look made by a person for the product...', type: 'Skill', author: 'Thinh Le' },
  { id: 'mailopoly', name: 'Mailopoly', desc: 'Mailopoly connects all your accounts at once — Gmai...', type: 'Connector & skill', author: 'Mailopoly' },
  { id: 'godot', name: 'Godot Game Design', desc: 'Describe a game and get it finished in Godot: a...', type: 'Connector & skill', author: 'Pagespool' },
];

export function PluginsView() {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState('All'); // 'All' | 'Connectors' | 'Skills'
  const [showAllInstalled, setShowAllInstalled] = useState(false);
  const [installedIds, setInstalledIds] = useState(() => {
    try {
      const saved = localStorage.getItem('claude_clone_installed_plugins');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('claude_clone_installed_plugins', JSON.stringify(installedIds));
    } catch {
      // ignore storage errors
    }
  }, [installedIds]);

  const toggleInstall = (id) => {
    setInstalledIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const matchPlugin = (p) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.author.toLowerCase().includes(q);
    if (!matchesQuery) return false;
    if (filterType === 'Connectors') return p.type.toLowerCase().includes('connector') || p.type.toLowerCase().includes('mcp');
    if (filterType === 'Skills') return p.type.toLowerCase().includes('skill');
    return true;
  };

  const popular = POPULAR_PLUGINS.filter(matchPlugin);
  const newlyAdded = NEW_PLUGINS.filter(matchPlugin);

  const renderRow = (plugin) => {
    const isInstalled = installedIds.includes(plugin.id);
    return (
      <div
        key={plugin.id}
        onClick={() => toggleInstall(plugin.id)}
        className="group flex items-start gap-3.5 p-3.5 -mx-2 rounded-xl hover:bg-[var(--bg-surface)]/90 border border-transparent hover:border-[var(--border-subtle)] transition-colors cursor-pointer"
      >
        <PluginLogo id={plugin.id} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[14.5px] font-semibold text-[var(--text-primary)] truncate">
              {plugin.name}
            </span>
            <VerifiedSeal className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
          </div>
          <p className="text-[13.5px] text-[var(--text-secondary)] truncate mt-0.5">
            {plugin.desc}
          </p>
          {plugin.note && (
            <p className="text-[12.5px] text-[var(--text-secondary)] mt-1">
              <strong className="font-semibold text-[var(--text-primary)]">No account yet?</strong>{' '}
              {plugin.note.replace('No account yet? ', '')}
            </p>
          )}
          <div className="text-[12.5px] text-[var(--text-muted)] mt-1">
            {plugin.type} · By {plugin.author}
          </div>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleInstall(plugin.id);
          }}
          title={isInstalled ? 'Remove plugin' : 'Add plugin'}
          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all border ${
            isInstalled
              ? 'bg-[var(--accent)]/15 border-[var(--accent)]/40 text-[var(--accent)] opacity-100'
              : 'bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] opacity-0 group-hover:opacity-100 focus:opacity-100'
          }`}
        >
          {isInstalled ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </button>
      </div>
    );
  };

  return (
    <div className="h-full overflow-y-auto px-8 lg:px-14 py-9">
      <div className="max-w-5xl mx-auto pb-16">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-5">
          <h1 className="font-serif-display text-[32px] font-medium text-[var(--text-primary)]">
            Plugins
          </h1>
          <button
            title="Plugin options"
            onClick={() => setShowAllInstalled((v) => !v)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* Search + Filter bar */}
        <div className="flex flex-wrap items-center gap-3 mb-9">
          <div className="flex-1 min-w-[220px] flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] focus-within:border-[var(--border-strong)]">
            <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="flex-1 bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none min-w-0"
            />
          </div>

          <div className="flex items-center p-0.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            {['All', 'Connectors', 'Skills'].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilterType(tab)}
                className={`px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors whitespace-nowrap ${
                  filterType === tab
                    ? 'bg-[var(--bg-surface-hover)] text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            onClick={() => { setQuery(''); setFilterType('All'); }}
            title="Reset filter"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
          >
            <ListFilter className="w-4 h-4" />
          </button>

          <button
            onClick={() => setShowAllInstalled(true)}
            className="flex items-center gap-1 px-3.5 py-2 rounded-lg text-[13.5px] font-medium bg-[var(--cta-bg)] text-[var(--cta-text)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            <span>Add</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Your plugins */}
        <section className="mb-10 pb-6 border-b border-[var(--border-subtle)]">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[14.5px] font-semibold text-[var(--text-primary)]">
              Your plugins
            </h2>
            <button
              onClick={() => setShowAllInstalled((v) => !v)}
              className="flex items-center gap-1 text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <span>{showAllInstalled ? 'Show less' : 'Show all'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-[13.5px] text-[var(--text-secondary)]">
            <strong className="font-medium text-[var(--text-primary)]">Included:</strong>{' '}
            {showAllInstalled
              ? [...INCLUDED_PLUGINS, ...installedIds].join(', ')
              : `google-workspace, import-memory, morning${installedIds.length > 0 ? ` and ${installedIds.length + 1} more` : ' and 1 more'}`}
          </p>
        </section>

        {/* Popular plugins */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[15.5px] font-semibold text-[var(--text-primary)]">
              Popular plugins
            </h2>
            <button
              onClick={() => setFilterType('All')}
              className="flex items-center gap-1 text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <span>Show all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1 divide-y divide-[var(--border-subtle)]/50 md:divide-y-0">
            {popular.map(renderRow)}
          </div>
        </section>

        {/* New */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[15.5px] font-semibold text-[var(--text-primary)]">
              New
            </h2>
            <button
              onClick={() => setFilterType('All')}
              className="flex items-center gap-1 text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <span>Show all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
            {newlyAdded.map(renderRow)}
          </div>
        </section>
      </div>
    </div>
  );
}
