import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Copy,
  Check,
  Download,
  Code2,
  Eye,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export function ArtifactPanel({ artifact, onClose }) {
  const [mode, setMode] = useState('preview'); // 'preview' | 'code'
  const [copied, setCopied] = useState(false);
  const mermaidRef = useRef(null);

  const type = (artifact?.type || '').toLowerCase();
  const content = artifact?.content || '';
  const isHtml = type.includes('html') || /^\s*<!doctype html|<html/i.test(content);
  const isSvg = type.includes('svg') || /^\s*<svg[\s>]/i.test(content);
  const isMermaid = type.includes('mermaid');
  const isMarkdown = type.includes('markdown') || type.includes('document') || type.includes('text');
  const canPreview = isHtml || isSvg || isMermaid || isMarkdown;

  useEffect(() => {
    setMode(canPreview ? 'preview' : 'code');
  }, [artifact?.id, canPreview]);

  useEffect(() => {
    if (mode === 'preview' && isMermaid && mermaidRef.current && window.mermaid) {
      mermaidRef.current.innerHTML = '';
      const id = `mermaid-${Date.now()}`;
      window.mermaid
        .render(id, content)
        .then(({ svg }) => {
          if (mermaidRef.current) mermaidRef.current.innerHTML = svg;
        })
        .catch(() => {
          if (mermaidRef.current) {
            mermaidRef.current.textContent = content;
          }
        });
    }
  }, [mode, isMermaid, content]);

  if (!artifact) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleDownload = () => {
    const ext = isHtml ? 'html' : isSvg ? 'svg' : isMarkdown ? 'md' : 'txt';
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(artifact.title || 'artifact').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <aside className="w-full lg:w-[46%] xl:w-[44%] h-full border-l border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-col shrink-0">
      {/* Header */}
      <div className="h-14 px-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 shrink-0">
        <div className="min-w-0">
          <div className="text-[14px] font-semibold text-[var(--text-primary)] truncate">
            {artifact.title || 'Artifact'}
          </div>
          <div className="text-[11.5px] text-[var(--text-muted)]">
            {artifact.type || 'code'}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {canPreview && (
            <div className="flex items-center p-0.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] mr-1">
              <button
                onClick={() => setMode('preview')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[12px] font-medium transition-colors ${
                  mode === 'preview'
                    ? 'bg-[var(--bg-surface-hover)] text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" /> Preview
              </button>
              <button
                onClick={() => setMode('code')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[12px] font-medium transition-colors ${
                  mode === 'code'
                    ? 'bg-[var(--bg-surface-hover)] text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" /> Code
              </button>
            </div>
          )}

          <button
            onClick={handleCopy}
            title="Copy code"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-[var(--accent)]" /> : <Copy className="w-4 h-4" />}
          </button>
          <button
            onClick={handleDownload}
            title="Download"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            title="Close panel"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0 overflow-auto">
        {mode === 'preview' && isHtml ? (
          <iframe
            title={artifact.title || 'HTML Preview'}
            sandbox="allow-scripts allow-forms"
            srcDoc={content}
            className="w-full h-full bg-white border-0"
          />
        ) : mode === 'preview' && isSvg ? (
          <div
            className="w-full h-full flex items-center justify-center p-6 bg-[var(--bg-surface)]"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : mode === 'preview' && isMermaid ? (
          <div className="p-6 flex items-center justify-center min-h-full">
            <div ref={mermaidRef} className="max-w-full overflow-x-auto" />
          </div>
        ) : mode === 'preview' && isMarkdown ? (
          <div className="p-8 max-w-2xl mx-auto chat-prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
          </div>
        ) : (
          <pre className="p-5 text-[13px] leading-relaxed font-mono text-[#E5E7EB] bg-[#141413] min-h-full overflow-x-auto">
            <code>{content}</code>
          </pre>
        )}
      </div>
    </aside>
  );
}
