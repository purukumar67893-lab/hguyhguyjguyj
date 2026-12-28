import React, { useState } from 'react';
import {
  Menu,
  PanelLeft,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Code2,
  Plus,
  Search,
  FolderKanban,
  Library,
  Sparkles,
  Plug,
  ChevronDown,
  ListFilter,
  Trash2,
  Pin,
  MoreHorizontal,
  Settings,
  Monitor,
  Edit3,
  Sun,
  Moon,
} from 'lucide-react';

export function Sidebar({
  open,
  onToggle,
  activeView,
  onNavigate,
  canGoBack,
  canGoForward,
  onGoBack,
  onGoForward,
  workspaceMode,
  onWorkspaceModeChange,
  onOpenSearch,
  onNewChat,
  conversations,
  currentConversationId,
  onSelectConversation,
  onDeleteConversation,
  onTogglePin,
  onRenameConversation,
  user,
  onOpenSettings,
  isDark,
  onToggleTheme,
}) {
  const [chatsExpanded, setChatsExpanded] = useState(true);
  const [chatFilter, setChatFilter] = useState('all'); // 'all' | 'pinned'
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');

  const filteredConversations = conversations.filter((conv) => {
    if (conv.is_archived) return false;
    if (chatFilter === 'pinned') return Boolean(conv.is_pinned);
    return true;
  });

  const navItems = [
    { id: 'search', label: 'Search', icon: Search, action: onOpenSearch },
    { id: 'projects', label: 'Projects', icon: FolderKanban, view: 'projects' },
    { id: 'library', label: 'Your library', icon: Library, view: 'library' },
    { id: 'explore', label: 'Explore', icon: Sparkles, view: 'explore', beta: true },
    { id: 'plugins', label: 'Plugins', icon: Plug, view: 'plugins' },
  ];

  const handleRenameSubmit = (id) => {
    const trimmed = editingTitle.trim();
    if (trimmed) onRenameConversation(id, trimmed);
    setEditingId(null);
    setEditingTitle('');
  };

  if (!open) {
    return (
      <div className="fixed top-3 left-3 z-30 flex items-center gap-1.5">
        <button
          onClick={onToggle}
          title="Open sidebar"
          className="w-9 h-9 rounded-lg flex items-center justify-center bg-[var(--bg-sidebar)]/90 border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
        >
          <PanelLeft className="w-4 h-4" />
        </button>
        <button
          onClick={onNewChat}
          title="New chat"
          className="w-9 h-9 rounded-lg flex items-center justify-center bg-[var(--bg-sidebar)]/90 border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <aside className="w-[260px] shrink-0 h-full bg-[var(--bg-sidebar)] border-r border-[var(--border-subtle)] flex flex-col select-none">
      {/* Top window controls / navigation bar */}
      <div className="flex items-center justify-between px-3 pt-3 pb-2 gap-1">
        <div className="flex items-center gap-0.5">
          <button
            onClick={onToggle}
            title="Menu"
            className="w-7 h-7 rounded-md flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
          >
            <Menu className="w-4 h-4" />
          </button>
          <button
            onClick={onToggle}
            title="Collapse sidebar"
            className="w-7 h-7 rounded-md flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
          >
            <PanelLeft className="w-4 h-4" />
          </button>
          <button
            onClick={onGoBack}
            disabled={!canGoBack}
            title="Back"
            className="w-7 h-7 rounded-md flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={onGoForward}
            disabled={!canGoForward}
            title="Forward"
            className="w-7 h-7 rounded-md flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Chat / Code segmented switcher */}
        <div className="flex items-center p-0.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
          <button
            onClick={() => onWorkspaceModeChange('chat')}
            title="Chat mode"
            className={`w-7 h-6 rounded-md flex items-center justify-center transition-colors ${
              workspaceMode === 'chat'
                ? 'bg-[var(--bg-surface-hover)] text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onWorkspaceModeChange('code')}
            title="Code mode"
            className={`w-7 h-6 rounded-md flex items-center justify-center transition-colors ${
              workspaceMode === 'code'
                ? 'bg-[var(--bg-surface-hover)] text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Primary actions */}
      <nav className="px-2.5 space-y-0.5 mt-1">
        <button
          onClick={onNewChat}
          className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13.5px] font-medium transition-colors whitespace-nowrap ${
            activeView === 'home' && !currentConversationId
              ? 'bg-[var(--bg-surface-hover)] text-[var(--text-primary)]'
              : 'text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]/80'
          }`}
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span>New</span>
        </button>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.view && activeView === item.view;
          return (
            <button
              key={item.id}
              onClick={() => (item.action ? item.action() : onNavigate(item.view))}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13.5px] transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-[var(--bg-surface-hover)] text-[var(--text-primary)] font-medium'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]/70'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
              {item.beta && (
                <span className="ml-0.5 text-[11px] font-normal text-[var(--text-muted)]">
                  Beta
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Chats list */}
      <div className="flex-1 min-h-0 flex flex-col mt-5 px-2.5">
        <div className="flex items-center justify-between px-2 pb-1.5 relative">
          <button
            onClick={() => setChatsExpanded((v) => !v)}
            className="flex items-center gap-1 text-[12px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <span>Chats</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${
                chatsExpanded ? '' : '-rotate-90'
              }`}
            />
          </button>

          <button
            onClick={() => setShowFilterMenu((v) => !v)}
            title="Filter chats"
            className={`w-6 h-6 rounded flex items-center justify-center transition-colors ${
              chatFilter !== 'all'
                ? 'text-[var(--accent)] bg-[var(--bg-surface-hover)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]'
            }`}
          >
            <ListFilter className="w-3.5 h-3.5" />
          </button>

          {showFilterMenu && (
            <div className="absolute right-1 top-7 z-40 w-32 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xl py-1">
              <button
                onClick={() => { setChatFilter('all'); setShowFilterMenu(false); }}
                className={`w-full text-left px-3 py-1.5 text-xs hover:bg-[var(--bg-surface-hover)] ${
                  chatFilter === 'all' ? 'text-[var(--text-primary)] font-medium' : 'text-[var(--text-secondary)]'
                }`}
              >
                All chats
              </button>
              <button
                onClick={() => { setChatFilter('pinned'); setShowFilterMenu(false); }}
                className={`w-full text-left px-3 py-1.5 text-xs hover:bg-[var(--bg-surface-hover)] ${
                  chatFilter === 'pinned' ? 'text-[var(--text-primary)] font-medium' : 'text-[var(--text-secondary)]'
                }`}
              >
                Pinned only
              </button>
            </div>
          )}
        </div>

        {chatsExpanded && (
          <div className="flex-1 overflow-y-auto space-y-0.5 pr-0.5">
            {filteredConversations.length === 0 ? (
              <button
                onClick={() => onNavigate('library')}
                className="w-full text-left px-2 py-1.5 text-[13px] text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors"
              >
                View all
              </button>
            ) : (
              <>
                {filteredConversations.slice(0, 28).map((conv) => {
                  const isSelected = activeView === 'chat' && conv.id === currentConversationId;
                  const isEditing = editingId === conv.id;
                  return (
                    <div
                      key={conv.id}
                      className={`group relative flex items-center rounded-lg transition-colors ${
                        isSelected
                          ? 'bg-[var(--bg-surface-hover)] text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)]/65 hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {isEditing ? (
                        <input
                          autoFocus
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          onBlur={() => handleRenameSubmit(conv.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleRenameSubmit(conv.id);
                            if (e.key === 'Escape') setEditingId(null);
                          }}
                          className="w-full px-2.5 py-1.5 text-[13px] bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-lg border border-[var(--accent)] outline-none"
                        />
                      ) : (
                        <button
                          onClick={() => onSelectConversation(conv.id)}
                          className="flex-1 min-w-0 text-left px-2.5 py-1.5 text-[13px] truncate flex items-center gap-1.5"
                        >
                          {Boolean(conv.is_pinned) && (
                            <Pin className="w-3 h-3 shrink-0 text-[var(--accent)]" />
                          )}
                          <span className="truncate">{conv.title || 'New conversation'}</span>
                        </button>
                      )}

                      {!isEditing && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveMenuId(activeMenuId === conv.id ? null : conv.id);
                          }}
                          className="opacity-0 group-hover:opacity-100 focus:opacity-100 mr-1 p-1 rounded hover:bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-opacity"
                          aria-label="Conversation options"
                        >
                          <MoreHorizontal className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {activeMenuId === conv.id && (
                        <div
                          className="absolute right-1 top-8 z-50 w-36 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xl py-1"
                          onMouseLeave={() => setActiveMenuId(null)}
                        >
                          <button
                            onClick={() => {
                              setEditingId(conv.id);
                              setEditingTitle(conv.title || '');
                              setActiveMenuId(null);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> Rename
                          </button>
                          <button
                            onClick={() => {
                              onTogglePin(conv);
                              setActiveMenuId(null);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
                          >
                            <Pin className="w-3.5 h-3.5" /> {conv.is_pinned ? 'Unpin' : 'Pin'}
                          </button>
                          <button
                            onClick={() => {
                              onDeleteConversation(conv.id);
                              setActiveMenuId(null);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-red-400 hover:bg-[var(--bg-surface-hover)]"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Delete
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
                <button
                  onClick={() => onNavigate('library')}
                  className="w-full text-left px-2.5 py-1.5 text-[12.5px] text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors"
                >
                  View all
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* Bottom account bar */}
      <div className="p-2.5 border-t border-[var(--border-subtle)]/70 flex items-center justify-between gap-1">
        <button
          onClick={onOpenSettings}
          className="flex-1 min-w-0 flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-[var(--bg-surface-hover)] transition-colors text-left"
        >
          <div className="w-7 h-7 rounded-full bg-[var(--bg-surface-hover)] border border-[var(--border-strong)] flex items-center justify-center text-xs font-semibold text-[var(--text-primary)] shrink-0">
            {(user?.name || 'P').slice(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1 flex items-center gap-1.5">
            <span className="text-[13px] font-medium text-[var(--text-primary)] truncate">
              {user?.name || 'User'}
            </span>
            <span className="text-[12px] text-[var(--text-muted)] shrink-0">· Free</span>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
        </button>

        <button
          onClick={onToggleTheme}
          title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors shrink-0"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
        <button
          onClick={onOpenSettings}
          title="Settings"
          className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors shrink-0"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
