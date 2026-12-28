import React, { useRef, useState, useEffect } from 'react';
import {
  Plus,
  Mic,
  ArrowUp,
  Square,
  ChevronDown,
  X,
  Check,
} from 'lucide-react';
import { WaveformIcon } from './icons';

export const MODEL_OPTIONS = [
  { id: 'claude-sonnet-4-20250514', label: 'Sonnet 5.6', effort: 'Medium', desc: 'Balanced speed and intelligence' },
  { id: 'claude-opus-4-20250514', label: 'Opus 4.6', effort: 'High', desc: 'Deep reasoning and complex tasks' },
  { id: 'claude-3-5-haiku-20241022', label: 'Haiku 4.5', effort: 'Fast', desc: 'Instant answers and quick edits' },
  { id: 'gemini-3.5-flash-lite', label: 'Gemini Flash', effort: 'Auto', desc: 'Fast built-in cloud assistant' },
];

export function Composer({
  value,
  onChange,
  onSend,
  onStop,
  isStreaming,
  disabled,
  selectedModel,
  onModelChange,
  selectedImages,
  onAddImages,
  onRemoveImage,
  placeholder = 'How can I help you today?',
  compact = false,
  autoFocus = false,
}) {
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const [showModels, setShowModels] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const currentModel = MODEL_OPTIONS.find((m) => m.id === selectedModel) || MODEL_OPTIONS[0];

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 220)}px`;
  }, [value]);

  useEffect(() => {
    if (autoFocus && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [autoFocus]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!isStreaming && (value.trim() || selectedImages.length > 0)) {
        onSend();
      }
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    files.forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = () => {
        onAddImages({
          name: file.name,
          data: reader.result,
          type: file.type,
        });
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleMicToggle = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    if (isListening) {
      setIsListening(false);
      return;
    }
    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        if (transcript) {
          onChange(value ? `${value} ${transcript}` : transcript);
        }
      };
      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const canSend = value.trim().length > 0 || selectedImages.length > 0;

  return (
    <div className="w-full relative">
      <div
        className={`w-full rounded-2xl bg-[var(--bg-composer)] border border-[var(--border-subtle)] focus-within:border-[var(--border-strong)] transition-colors ${
          compact ? 'px-3.5 py-2.5' : 'px-4 pt-3.5 pb-3'
        }`}
      >
        {/* Attached image thumbnails */}
        {selectedImages.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2.5">
            {selectedImages.map((img, idx) => (
              <div key={idx} className="relative group w-16 h-16 rounded-lg overflow-hidden border border-[var(--border-subtle)]">
                <img
                  src={img.data}
                  alt={img.name || 'Attachment'}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => onRemoveImage(idx)}
                  title="Remove attachment"
                  className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        <textarea
          ref={textareaRef}
          rows={compact ? 1 : 2}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder={placeholder}
          className="w-full resize-none bg-transparent text-[15px] leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none max-h-[220px]"
        />

        {/* Bottom action toolbar */}
        <div className="flex items-center justify-between mt-2 gap-2">
          <div className="flex items-center gap-1">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Attach image"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5 relative">
            {/* Model selector */}
            <button
              type="button"
              onClick={() => setShowModels((v) => !v)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors whitespace-nowrap"
            >
              <span className="font-medium">{currentModel.label}</span>
              <span className="text-[var(--text-muted)]">{currentModel.effort}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            </button>

            {showModels && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowModels(false)}
                />
                <div className="absolute right-0 bottom-10 z-50 w-64 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-2xl py-1.5 animate-modalPop">
                  {MODEL_OPTIONS.map((model) => (
                    <button
                      key={model.id}
                      onClick={() => {
                        onModelChange(model.id);
                        setShowModels(false);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 hover:bg-[var(--bg-surface-hover)] transition-colors text-left"
                    >
                      <div>
                        <div className="text-[13px] font-medium text-[var(--text-primary)] flex items-center gap-1.5">
                          <span>{model.label}</span>
                          <span className="text-[11px] font-normal text-[var(--text-muted)]">{model.effort}</span>
                        </div>
                        <div className="text-[11.5px] text-[var(--text-muted)]">{model.desc}</div>
                      </div>
                      {model.id === selectedModel && (
                        <Check className="w-4 h-4 text-[var(--accent)] shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* Voice input */}
            <button
              type="button"
              onClick={handleMicToggle}
              title={isListening ? 'Listening…' : 'Voice input'}
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                isListening
                  ? 'text-[var(--accent)] bg-[var(--accent)]/15'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]'
              }`}
            >
              <Mic className="w-4 h-4" />
            </button>

            {/* Send / Stop / Voice Waveform */}
            {isStreaming ? (
              <button
                type="button"
                onClick={onStop}
                title="Stop response"
                className="w-8 h-8 rounded-lg bg-[var(--cta-bg)] text-[var(--cta-text)] flex items-center justify-center hover:opacity-90 transition-opacity"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
              </button>
            ) : canSend ? (
              <button
                type="button"
                onClick={onSend}
                title="Send message"
                className="w-8 h-8 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white flex items-center justify-center transition-colors"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleMicToggle}
                title="Voice mode"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors"
              >
                <WaveformIcon className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
