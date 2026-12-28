import React, { useState, useEffect, useRef, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeHighlight from 'rehype-highlight';
import {
  PenLine,
  GraduationCap,
  Code2,
  Coffee,
  Lightbulb,
  Copy,
  Check,
  RotateCcw,
  FileCode2,
  AlertCircle,
  X,
} from 'lucide-react';
import { ClaudeStarburst } from './components/icons';
import { Sidebar } from './components/Sidebar';
import { Composer } from './components/Composer';
import { SearchModal } from './components/SearchModal';
import { ProjectsView } from './components/ProjectsView';
import { LibraryView } from './components/LibraryView';
import { ExploreView } from './components/ExploreView';
import { PluginsView } from './components/PluginsView';
import { ArtifactPanel } from './components/ArtifactPanel';
import { SettingsModal } from './components/SettingsModal';

const API_BASE = '/api';

const HOME_CATEGORIES = [
  {
    id: 'write',
    label: 'Write',
    icon: PenLine,
    prompt: 'Help me write a clear, compelling draft for ',
  },
  {
    id: 'learn',
    label: 'Learn',
    icon: GraduationCap,
    prompt: 'Explain simply with concrete examples how ',
  },
  {
    id: 'code',
    label: 'Code',
    icon: Code2,
    prompt: 'Write clean, well-structured code for ',
  },
  {
    id: 'life',
    label: 'Life stuff',
    icon: Coffee,
    prompt: 'Help me plan and organize ',
  },
  {
    id: 'choice',
    label: "Claude's choice",
    icon: Lightbulb,
    prompt: 'Surprise me with an interesting interactive HTML/SVG mini-project I can try right now.',
  },
];

// Code block with copy header
function CodeBlock({ inline, className, children, ...props }) {
  const [copied, setCopied] = useState(false);
  const codeText = String(children || '').replace(/\n$/, '');
  const match = /language-(\w+)/.exec(className || '');
  const language = match ? match[1] : '';

  if (inline || (!match && !codeText.includes('\n'))) {
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="my-3 rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[#141413]">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 bg-[#1B1B19] text-[12px] text-[#9E9D96]">
        <span className="font-mono">{language || 'code'}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 hover:text-white transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#D97757]" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <div className="p-4 overflow-x-auto text-[13px] leading-relaxed font-mono">
        <code className={className} {...props}>
          {children}
        </code>
      </div>
    </div>
  );
}

export default function App() {
  // Theme (dark default matching screenshots)
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem('claude_clone_theme');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('claude_clone_theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  // Navigation history
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [workspaceMode, setWorkspaceMode] = useState('chat'); // 'chat' | 'code'
  const [navHistory, setNavHistory] = useState([{ view: 'home', convId: null }]);
  const [navIndex, setNavIndex] = useState(0);

  const currentRoute = navHistory[navIndex] || { view: 'home', convId: null };
  const activeView = currentRoute.view;
  const currentConversationId = currentRoute.convId;

  const navigate = useCallback((view, convId = null) => {
    setNavHistory((prev) => {
      const sliced = prev.slice(0, navIndex + 1);
      const last = sliced[sliced.length - 1];
      if (last && last.view === view && last.convId === convId) return prev;
      return [...sliced, { view, convId }];
    });
    setNavIndex((prev) => {
      const current = navHistory[prev];
      if (current && current.view === view && current.convId === convId) return prev;
      return prev + 1;
    });
  }, [navHistory, navIndex]);

  const canGoBack = navIndex > 0;
  const canGoForward = navIndex < navHistory.length - 1;

  // Data state backed by SQLite Express server
  const [user, setUser] = useState({ name: 'POURO', email: 'user@example.com' });
  const [customInstructions, setCustomInstructions] = useState('');
  const [conversations, setConversations] = useState([]);
  const [projects, setProjects] = useState([]);
  const [allArtifacts, setAllArtifacts] = useState([]);
  const [messages, setMessages] = useState([]);
  const [messageArtifacts, setMessageArtifacts] = useState({});
  const [activeProjectId, setActiveProjectId] = useState(null);

  // Composer / streaming state
  const [input, setInput] = useState('');
  const [selectedModel, setSelectedModel] = useState('claude-sonnet-4-20250514');
  const [selectedImages, setSelectedImages] = useState([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorBanner, setErrorBanner] = useState('');
  const [lastFailedPrompt, setLastFailedPrompt] = useState(null);
  const [copiedMsgId, setCopiedMsgId] = useState(null);

  // Overlays / panels
  const [showSearch, setShowSearch] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showUpgradeNotice, setShowUpgradeNotice] = useState(false);
  const [currentArtifact, setCurrentArtifact] = useState(null);

  const abortRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Load initial data
  const refreshConversations = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/conversations`);
      if (res.ok) setConversations(await res.json());
    } catch {
      // ignore
    }
  }, []);

  const refreshProjects = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/projects`);
      if (res.ok) setProjects(await res.json());
    } catch {
      // ignore
    }
  }, []);

  const refreshAllArtifacts = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/artifacts`);
      if (res.ok) setAllArtifacts(await res.json());
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    refreshConversations();
    refreshProjects();
    refreshAllArtifacts();

    fetch(`${API_BASE}/auth/me`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) setUser(data);
      })
      .catch(() => {});

    fetch(`${API_BASE}/settings/custom-instructions`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.custom_instructions) setCustomInstructions(data.custom_instructions);
      })
      .catch(() => {});
  }, [refreshConversations, refreshProjects, refreshAllArtifacts]);

  // Global Cmd/Ctrl+K for Search modal
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowSearch((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Load messages when switching conversation
  const loadConversationMessages = useCallback(async (convId) => {
    if (!convId) {
      setMessages([]);
      setMessageArtifacts({});
      return;
    }
    try {
      const [msgRes, artRes] = await Promise.all([
        fetch(`${API_BASE}/conversations/${convId}/messages`),
        fetch(`${API_BASE}/conversations/${convId}/artifacts`),
      ]);
      if (msgRes.ok) {
        const msgData = await msgRes.json();
        setMessages(Array.isArray(msgData) ? msgData : []);
      }
      if (artRes.ok) {
        const artData = await artRes.json();
        const grouped = {};
        (artData || []).forEach((art) => {
          if (!grouped[art.message_id]) grouped[art.message_id] = [];
          grouped[art.message_id].push(art);
        });
        setMessageArtifacts(grouped);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (activeView === 'chat' && currentConversationId && !isStreaming) {
      loadConversationMessages(currentConversationId);
    }
  }, [activeView, currentConversationId, loadConversationMessages, isStreaming]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isStreaming]);

  const handleNewChat = useCallback(() => {
    if (abortRef.current) abortRef.current.abort();
    setIsStreaming(false);
    setMessages([]);
    setMessageArtifacts({});
    setCurrentArtifact(null);
    setActiveProjectId(null);
    setErrorBanner('');
    setInput('');
    setSelectedImages([]);
    navigate('home', null);
  }, [navigate]);

  const handleSelectConversation = useCallback((convId) => {
    setErrorBanner('');
    setCurrentArtifact(null);
    navigate('chat', convId);
  }, [navigate]);

  const handleDeleteConversation = async (convId) => {
    try {
      await fetch(`${API_BASE}/conversations/${convId}`, { method: 'DELETE' });
      await refreshConversations();
      refreshAllArtifacts();
      if (currentConversationId === convId) {
        handleNewChat();
      }
    } catch {
      // ignore
    }
  };

  const handleTogglePin = async (conv) => {
    try {
      await fetch(`${API_BASE}/conversations/${conv.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_pinned: !conv.is_pinned }),
      });
      refreshConversations();
    } catch {
      // ignore
    }
  };

  const handleRenameConversation = async (convId, newTitle) => {
    try {
      await fetch(`${API_BASE}/conversations/${convId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTitle }),
      });
      refreshConversations();
    } catch {
      // ignore
    }
  };

  const handleCreateProject = async (payload) => {
    const res = await fetch(`${API_BASE}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) await refreshProjects();
  };

  const handleDeleteProject = async (projectId) => {
    await fetch(`${API_BASE}/projects/${projectId}`, { method: 'DELETE' });
    await refreshProjects();
  };

  const handleStartProjectChat = (project) => {
    setActiveProjectId(project.id);
    setMessages([]);
    setCurrentArtifact(null);
    navigate('home', null);
  };

  const handleStartFromPrompt = (promptText) => {
    setInput(promptText);
    setCurrentArtifact(null);
    navigate('home', null);
  };

  const handleSaveProfile = async (payload) => {
    const res = await fetch(`${API_BASE}/auth/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const updated = await res.json();
      setUser(updated);
    } else {
      setUser((prev) => ({ ...prev, ...payload }));
    }
  };

  const handleSaveCustomInstructions = async (text) => {
    setCustomInstructions(text);
    await fetch(`${API_BASE}/settings/custom-instructions`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ custom_instructions: text }),
    });
  };

  const handleStopStream = () => {
    abortRef.current?.abort();
    setIsStreaming(false);
  };

  const sendMessage = async (overrideText = null, overrideImages = null) => {
    const messageText = (overrideText !== null ? overrideText : input).trim();
    const imagesToSend = overrideImages !== null ? overrideImages : selectedImages;
    if (!messageText && imagesToSend.length === 0) return;

    setErrorBanner('');
    setLastFailedPrompt(null);
    setInput('');
    setSelectedImages([]);

    let targetConvId = activeView === 'chat' ? currentConversationId : null;
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      // Create conversation if starting from home
      if (!targetConvId) {
        const createRes = await fetch(`${API_BASE}/conversations`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: messageText.slice(0, 60) || 'New conversation',
            model: selectedModel,
            project_id: activeProjectId || null,
          }),
        });
        if (!createRes.ok) throw new Error('Could not create conversation');
        const created = await createRes.json();
        targetConvId = created.id;
        setActiveProjectId(null);
        navigate('chat', targetConvId);
      }

      // Append optimistic user + assistant placeholder messages
      const tempUserId = `temp-user-${Date.now()}`;
      const tempAsstId = `temp-asst-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: tempUserId,
          role: 'user',
          content: messageText,
          images: imagesToSend.length > 0 ? JSON.stringify(imagesToSend) : null,
        },
        {
          id: tempAsstId,
          role: 'assistant',
          content: '',
        },
      ]);

      setIsStreaming(true);

      const res = await fetch(`${API_BASE}/conversations/${targetConvId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: messageText,
          role: 'user',
          images: imagesToSend.length > 0 ? imagesToSend : undefined,
        }),
        signal: controller.signal,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({ error: 'Failed to send message' }));
        throw new Error(errData.error || errData.details || 'Failed to send message');
      }

      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('text/event-stream')) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let accumulated = '';
        let finalMsgId = null;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            if (!line.startsWith('data: ')) continue;
            const raw = line.slice(6).trim();
            if (!raw) continue;
            try {
              const event = JSON.parse(raw);
              if (event.type === 'content' && event.text) {
                accumulated += event.text;
                setMessages((prev) =>
                  prev.map((m) => (m.id === tempAsstId ? { ...m, content: accumulated } : m))
                );
              } else if (event.type === 'error') {
                throw new Error(event.error || event.details || 'Stream error');
              } else if (event.type === 'done') {
                finalMsgId = event.messageId;
              }
            } catch (parseErr) {
              if (parseErr.message && !parseErr.message.includes('JSON')) {
                throw parseErr;
              }
            }
          }
        }

        // Refresh artifacts and conversations
        if (finalMsgId) {
          const artRes = await fetch(`${API_BASE}/conversations/${targetConvId}/artifacts`);
          if (artRes.ok) {
            const artList = await artRes.json();
            const grouped = {};
            (artList || []).forEach((art) => {
              if (!grouped[art.message_id]) grouped[art.message_id] = [];
              grouped[art.message_id].push(art);
            });
            setMessageArtifacts(grouped);
            const newest = (artList || []).find((a) => a.message_id === finalMsgId);
            if (newest) setCurrentArtifact(newest);
          }
          setMessages((prev) =>
            prev.map((m) => (m.id === tempAsstId ? { ...m, id: finalMsgId } : m))
          );
        }
      }

      refreshConversations();
      refreshAllArtifacts();
    } catch (err) {
      if (err.name === 'AbortError') return;
      console.error('Error sending message:', err);
      setErrorBanner(err.message || 'An error occurred while sending your message.');
      setLastFailedPrompt({ text: messageText, images: imagesToSend });
      setMessages((prev) => prev.filter((m) => !(String(m.id).startsWith('temp-asst-') && !m.content)));
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  };

  const handleCopyMessage = async (msg) => {
    try {
      await navigator.clipboard.writeText(msg.content || '');
      setCopiedMsgId(msg.id);
      setTimeout(() => setCopiedMsgId(null), 1600);
    } catch {
      // ignore
    }
  };

  const activeConversation = conversations.find((c) => c.id === currentConversationId);
  const activeProject = projects.find((p) => p.id === activeProjectId);

  return (
    <div className="h-screen w-screen overflow-hidden flex bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Left Sidebar */}
      <Sidebar
        open={sidebarOpen}
        onToggle={() => setSidebarOpen((v) => !v)}
        activeView={activeView}
        onNavigate={(view) => navigate(view, null)}
        canGoBack={canGoBack}
        canGoForward={canGoForward}
        onGoBack={() => setNavIndex((i) => Math.max(0, i - 1))}
        onGoForward={() => setNavIndex((i) => Math.min(navHistory.length - 1, i + 1))}
        workspaceMode={workspaceMode}
        onWorkspaceModeChange={(mode) => {
          setWorkspaceMode(mode);
          if (mode === 'code') {
            setInput((prev) => prev || 'Help me build and refactor ');
          }
        }}
        onOpenSearch={() => setShowSearch(true)}
        onNewChat={handleNewChat}
        conversations={conversations}
        currentConversationId={currentConversationId}
        onSelectConversation={handleSelectConversation}
        onDeleteConversation={handleDeleteConversation}
        onTogglePin={handleTogglePin}
        onRenameConversation={handleRenameConversation}
        user={user}
        onOpenSettings={() => setShowSettings(true)}
        isDark={isDark}
        onToggleTheme={() => setIsDark((v) => !v)}
      />

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 h-full flex overflow-hidden">
        <div className="flex-1 min-w-0 h-full flex flex-col relative">
          {/* Error Banner */}
          {errorBanner && (
            <div className="mx-auto mt-3 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-[13px] flex items-center gap-3 max-w-2xl z-20">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span className="flex-1">{errorBanner}</span>
              {lastFailedPrompt && (
                <button
                  onClick={() => sendMessage(lastFailedPrompt.text, lastFailedPrompt.images)}
                  className="text-[12px] font-medium underline hover:text-white shrink-0"
                >
                  Retry
                </button>
              )}
              <button onClick={() => setErrorBanner('')} className="hover:text-white">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* HOME VIEW matching screenshots 8 & 9 */}
          {activeView === 'home' && (
            <div className="flex-1 flex flex-col items-center justify-center px-6 relative overflow-y-auto">
              {/* Top center subtle Free plan · Upgrade pill */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2">
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-surface)]/75 border border-[var(--border-subtle)] text-[12.5px] whitespace-nowrap">
                  <span className="text-[var(--text-secondary)]">Free plan</span>
                  <span className="text-[var(--text-muted)]">·</span>
                  <button
                    onClick={() => setShowUpgradeNotice((v) => !v)}
                    className="text-[#8AB4F8] hover:underline font-medium"
                  >
                    Upgrade
                  </button>
                </div>
                {showUpgradeNotice && (
                  <div className="mt-2 p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xl text-[12.5px] text-[var(--text-secondary)] w-64 text-center">
                    Configure an Anthropic or Gemini key in Secrets to unlock higher rate limits.
                  </div>
                )}
              </div>

              <div className="w-full max-w-[680px] flex flex-col items-center -mt-6">
                {activeProject && (
                  <div className="mb-3 text-[12.5px] text-[var(--accent)] font-medium">
                    Project · {activeProject.name}
                  </div>
                )}

                {/* Starburst + Serif greeting */}
                <div className="flex items-center gap-3.5 mb-8">
                  <ClaudeStarburst className="w-9 h-9 shrink-0" />
                  <h1 className="font-serif-display text-[36px] sm:text-[42px] font-normal text-[var(--text-primary)] leading-tight">
                    What shall we think through?
                  </h1>
                </div>

                {/* Rounded dark composer */}
                <Composer
                  value={input}
                  onChange={setInput}
                  onSend={() => sendMessage()}
                  onStop={handleStopStream}
                  isStreaming={isStreaming}
                  selectedModel={selectedModel}
                  onModelChange={setSelectedModel}
                  selectedImages={selectedImages}
                  onAddImages={(img) => setSelectedImages((prev) => [...prev, img])}
                  onRemoveImage={(idx) => setSelectedImages((prev) => prev.filter((_, i) => i !== idx))}
                  autoFocus
                />

                {/* 5 compact category chips */}
                <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
                  {HOME_CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setInput(cat.prompt)}
                        className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--bg-surface)]/80 hover:bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] text-[13.5px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
                      >
                        <Icon className="w-4 h-4 shrink-0" strokeWidth={1.7} />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* CHAT VIEW */}
          {activeView === 'chat' && (
            <div className="flex-1 min-h-0 flex flex-col">
              {/* Chat header */}
              <div className={`h-13 px-5 py-3 border-b border-[var(--border-subtle)]/70 flex items-center justify-between gap-4 shrink-0 ${!sidebarOpen ? 'pl-28' : ''}`}>
                <div className="min-w-0 flex items-center gap-2">
                  <ClaudeStarburst className="w-5 h-5 shrink-0" />
                  <h2 className="text-[14.5px] font-medium text-[var(--text-primary)] truncate">
                    {activeConversation?.title || 'New conversation'}
                  </h2>
                </div>
                {currentArtifact === null && allArtifacts.some((a) => a.conversation_id === currentConversationId) && (
                  <button
                    onClick={() => {
                      const art = allArtifacts.find((a) => a.conversation_id === currentConversationId);
                      if (art) setCurrentArtifact(art);
                    }}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[12.5px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] whitespace-nowrap"
                  >
                    <FileCode2 className="w-3.5 h-3.5" /> Artifacts
                  </button>
                )}
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6">
                <div className="max-w-[740px] mx-auto space-y-6 pb-6">
                  {messages.map((msg) => {
                    let parsedImages = [];
                    if (msg.images) {
                      try {
                        parsedImages = typeof msg.images === 'string' ? JSON.parse(msg.images) : msg.images;
                      } catch {
                        parsedImages = [];
                      }
                    }

                    const isUser = msg.role === 'user';
                    const arts = messageArtifacts[msg.id] || [];

                    return (
                      <div key={msg.id} className={isUser ? 'flex justify-end' : 'flex items-start gap-3'}>
                        {!isUser && (
                          <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                            <ClaudeStarburst className="w-5 h-5" />
                          </div>
                        )}

                        <div className={isUser ? 'max-w-[82%]' : 'flex-1 min-w-0'}>
                          {parsedImages.length > 0 && (
                            <div className={`flex flex-wrap gap-2 mb-2 ${isUser ? 'justify-end' : ''}`}>
                              {parsedImages.map((img, i) => (
                                <img
                                  key={i}
                                  src={img.data}
                                  alt={img.name || 'Uploaded image'}
                                  className="max-h-48 rounded-xl border border-[var(--border-subtle)] object-cover"
                                />
                              ))}
                            </div>
                          )}

                          {isUser ? (
                            <div className="px-4 py-2.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[15px] leading-relaxed text-[var(--text-primary)] whitespace-pre-wrap">
                              {msg.content}
                            </div>
                          ) : (
                            <div className="group">
                              {!msg.content && isStreaming ? (
                                <div className="py-2 text-[14px] text-[var(--text-muted)]">Thinking…</div>
                              ) : (
                                <div className="chat-prose">
                                  <ReactMarkdown
                                    remarkPlugins={[remarkGfm, remarkMath]}
                                    rehypePlugins={[rehypeKatex, rehypeHighlight]}
                                    components={{ code: CodeBlock }}
                                  >
                                    {msg.content}
                                  </ReactMarkdown>
                                </div>
                              )}

                              {arts.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-3">
                                  {arts.map((art) => (
                                    <button
                                      key={art.id}
                                      onClick={() => setCurrentArtifact(art)}
                                      className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] text-[13px] text-[var(--text-primary)] transition-colors"
                                    >
                                      <FileCode2 className="w-4 h-4 text-[var(--accent)]" />
                                      <span className="font-medium truncate max-w-[220px]">{art.title || 'View artifact'}</span>
                                    </button>
                                  ))}
                                </div>
                              )}

                              {msg.content && (
                                <div className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                                  <button
                                    onClick={() => handleCopyMessage(msg)}
                                    title="Copy response"
                                    className="p-1.5 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
                                  >
                                    {copiedMsgId === msg.id ? <Check className="w-3.5 h-3.5 text-[var(--accent)]" /> : <Copy className="w-3.5 h-3.5" />}
                                  </button>
                                  <button
                                    onClick={() => {
                                      const prevUser = [...messages].reverse().find((m) => m.role === 'user');
                                      if (prevUser) sendMessage(prevUser.content);
                                    }}
                                    title="Retry"
                                    className="p-1.5 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
                                  >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Sticky bottom composer */}
              <div className="px-5 sm:px-8 pb-5 pt-2 shrink-0">
                <div className="max-w-[740px] mx-auto">
                  <Composer
                    value={input}
                    onChange={setInput}
                    onSend={() => sendMessage()}
                    onStop={handleStopStream}
                    isStreaming={isStreaming}
                    selectedModel={selectedModel}
                    onModelChange={setSelectedModel}
                    selectedImages={selectedImages}
                    onAddImages={(img) => setSelectedImages((prev) => [...prev, img])}
                    onRemoveImage={(idx) => setSelectedImages((prev) => prev.filter((_, i) => i !== idx))}
                    placeholder="Reply to Claude…"
                    compact
                  />
                </div>
              </div>
            </div>
          )}

          {/* PROJECTS VIEW */}
          {activeView === 'projects' && (
            <ProjectsView
              projects={projects}
              conversations={conversations}
              onCreateProject={handleCreateProject}
              onDeleteProject={handleDeleteProject}
              onStartProjectChat={handleStartProjectChat}
              onSelectConversation={handleSelectConversation}
            />
          )}

          {/* YOUR LIBRARY VIEW */}
          {activeView === 'library' && (
            <LibraryView
              artifacts={allArtifacts}
              conversations={conversations}
              onSelectConversation={handleSelectConversation}
              onOpenArtifact={(art) => {
                setCurrentArtifact(art);
                if (art.conversation_id) navigate('chat', art.conversation_id);
              }}
              onStartFromPrompt={handleStartFromPrompt}
            />
          )}

          {/* EXPLORE VIEW */}
          {activeView === 'explore' && (
            <ExploreView
              onStartFromPrompt={handleStartFromPrompt}
              onOpenProfile={() => setShowSettings(true)}
            />
          )}

          {/* PLUGINS VIEW */}
          {activeView === 'plugins' && <PluginsView />}
        </div>

        {/* Right Slide-out Artifact Panel */}
        {currentArtifact && (
          <ArtifactPanel
            artifact={currentArtifact}
            onClose={() => setCurrentArtifact(null)}
          />
        )}
      </main>

      {/* Search Command Palette Modal */}
      <SearchModal
        open={showSearch}
        onClose={() => setShowSearch(false)}
        conversations={conversations}
        artifacts={allArtifacts}
        projects={projects}
        onSelectConversation={handleSelectConversation}
        onOpenArtifact={(art) => {
          setCurrentArtifact(art);
          if (art.conversation_id) navigate('chat', art.conversation_id);
        }}
        onOpenProject={() => navigate('projects', null)}
        onNewChat={handleNewChat}
      />

      {/* Settings / Profile Modal */}
      <SettingsModal
        open={showSettings}
        onClose={() => setShowSettings(false)}
        user={user}
        onSaveProfile={handleSaveProfile}
        customInstructions={customInstructions}
        onSaveCustomInstructions={handleSaveCustomInstructions}
        isDark={isDark}
        onToggleTheme={() => setIsDark((v) => !v)}
      />
    </div>
  );
}
