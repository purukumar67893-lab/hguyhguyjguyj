import React, { useState } from 'react';
import {
  Search,
  ArrowUpDown,
  Trash2,
  FolderOpen,
  X,
  Plus,
} from 'lucide-react';

export function ProjectsView({
  projects,
  conversations,
  onCreateProject,
  onDeleteProject,
  onStartProjectChat,
  onSelectConversation,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('newest'); // 'newest' | 'name'
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [instructions, setInstructions] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = [...projects]
    .filter((p) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (p.name || '').toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q);
    })
    .sort((a, b) => {
      if (sortOrder === 'name') return (a.name || '').localeCompare(b.name || '');
      return (b.id || 0) - (a.id || 0);
    });

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    await onCreateProject({
      name: name.trim(),
      description: description.trim(),
      custom_instructions: instructions.trim(),
    });
    setName('');
    setDescription('');
    setInstructions('');
    setShowCreateModal(false);
  };

  if (selectedProject) {
    const projectChats = conversations.filter((c) => c.project_id === selectedProject.id);
    return (
      <div className="h-full overflow-y-auto px-8 lg:px-14 py-9">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={() => setSelectedProject(null)}
            className="text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] mb-4 transition-colors"
          >
            ← Back to Projects
          </button>

          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="font-serif-display text-[32px] font-medium text-[var(--text-primary)]">
                {selectedProject.name}
              </h1>
              {selectedProject.description && (
                <p className="text-[14.5px] text-[var(--text-secondary)] mt-1">
                  {selectedProject.description}
                </p>
              )}
            </div>
            <button
              onClick={() => onStartProjectChat(selectedProject)}
              className="px-4 py-2 rounded-lg text-[13.5px] font-medium bg-[var(--cta-bg)] text-[var(--cta-text)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              New chat in project
            </button>
          </div>

          {selectedProject.custom_instructions && (
            <div className="mb-6 p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <div className="text-[12px] font-medium text-[var(--text-muted)] mb-1">
                Custom instructions
              </div>
              <p className="text-[13.5px] text-[var(--text-secondary)] whitespace-pre-wrap">
                {selectedProject.custom_instructions}
              </p>
            </div>
          )}

          <div className="space-y-1.5">
            <h2 className="text-[13px] font-medium text-[var(--text-muted)] mb-2">
              Conversations · {projectChats.length}
            </h2>
            {projectChats.length === 0 ? (
              <div className="py-12 text-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 text-[13.5px] text-[var(--text-muted)]">
                No conversations in this project yet. Start one above.
              </div>
            ) : (
              projectChats.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => onSelectConversation(chat.id)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 hover:bg-[var(--bg-surface-hover)] transition-colors text-left"
                >
                  <span className="text-[14px] font-medium text-[var(--text-primary)] truncate">
                    {chat.title || 'New conversation'}
                  </span>
                  <span className="text-[12px] text-[var(--text-muted)] shrink-0 tabular-nums ml-4">
                    {chat.message_count || 0} messages
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto px-8 lg:px-14 py-9 flex flex-col">
      <div className="max-w-6xl w-full mx-auto flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 pb-6">
          <h1 className="font-serif-display text-[32px] font-medium text-[var(--text-primary)]">
            Projects
          </h1>

          <div className="flex items-center gap-2 shrink-0">
            {searchOpen && (
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects…"
                className="w-48 px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--border-strong)]"
              />
            )}
            <button
              onClick={() => {
                setSearchOpen((v) => !v);
                if (searchOpen) setSearchQuery('');
              }}
              title="Search projects"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={() => setSortOrder((s) => (s === 'newest' ? 'name' : 'newest'))}
              title={`Sort by ${sortOrder === 'newest' ? 'name' : 'newest'}`}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
            >
              <ArrowUpDown className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2 rounded-lg text-[13.5px] font-medium bg-[var(--cta-bg)] text-[var(--cta-text)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              New project
            </button>
          </div>
        </div>

        {/* Empty state matching screenshot 6 */}
        {filtered.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center pb-24 text-center">
            <svg
              viewBox="0 0 64 64"
              fill="none"
              className="w-16 h-16 mb-5 text-[var(--text-primary)]"
              aria-hidden="true"
            >
              <rect x="10" y="10" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
              <rect x="26" y="10" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
              <rect x="10" y="26" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
              <rect x="26" y="26" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.8" fill="var(--bg-canvas)" />
              <path
                d="M33 34v13c0 3 2.5 5.5 6 5.5h8c3.5 0 6-2.5 6-6v-9.5a2 2 0 00-4 0v2m0-4a2 2 0 00-4 0v2m0-5a2 2 0 00-4 0v4m0-1V29a2 2 0 00-4 0v11l-3.5-3.5a2 2 0 00-3 2.6L33 46"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h2 className="text-[16px] font-semibold text-[var(--text-primary)] mb-1.5">
              Looking to start a project?
            </h2>
            <p className="text-[14px] text-[var(--text-secondary)] max-w-[320px] leading-relaxed mb-5">
              Upload materials, set custom instructions, and organize conversations in one space.
            </p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2 rounded-lg text-[13.5px] font-medium bg-[var(--bg-surface-hover)] hover:bg-[var(--border-strong)]/60 text-[var(--text-primary)] border border-[var(--border-subtle)] transition-colors"
            >
              New project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
            {filtered.map((project) => {
              const count = conversations.filter((c) => c.project_id === project.id).length;
              return (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors cursor-pointer flex flex-col justify-between min-h-[144px]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[15px] font-semibold text-[var(--text-primary)] flex items-center gap-2 truncate">
                        <FolderOpen className="w-4 h-4 text-[var(--accent)] shrink-0" />
                        <span className="truncate">{project.name}</span>
                      </h3>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteProject(project.id);
                        }}
                        title="Delete project"
                        className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-[var(--bg-surface-hover)] text-[var(--text-muted)] hover:text-red-400 transition-opacity"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[13px] text-[var(--text-secondary)] mt-2 line-clamp-2">
                      {project.description || 'Workspace with custom instructions and organized chats.'}
                    </p>
                  </div>
                  <div className="text-[12px] text-[var(--text-muted)] mt-4 tabular-nums">
                    {count} {count === 1 ? 'chat' : 'chats'}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Create project modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setShowCreateModal(false)}
        >
          <form
            onSubmit={handleCreate}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-2xl p-6 space-y-4 animate-modalPop"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif-display text-[22px] text-[var(--text-primary)]">New project</h2>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="p-1 rounded-lg hover:bg-[var(--bg-surface-hover)] text-[var(--text-muted)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[var(--text-secondary)] mb-1">
                Name
              </label>
              <input
                autoFocus
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Product Launch, Research Notes"
                className="w-full px-3 py-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[14px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[var(--text-secondary)] mb-1">
                Description
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What are you working on?"
                className="w-full px-3 py-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[14px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] resize-none"
              />
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[var(--text-secondary)] mb-1">
                Custom instructions (optional)
              </label>
              <textarea
                rows={3}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Set tone, constraints, or context for chats in this project…"
                className="w-full px-3 py-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[14px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 rounded-lg text-[13px] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg text-[13px] font-medium bg-[var(--cta-bg)] text-[var(--cta-text)] hover:opacity-90"
              >
                Create project
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
