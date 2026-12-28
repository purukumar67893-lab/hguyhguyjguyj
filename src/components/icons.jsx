import React from 'react';

// Iconic terracotta Claude starburst logo mark
export function ClaudeStarburst({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g stroke="#D97757" strokeWidth="2.8" strokeLinecap="round">
        <line x1="18" y1="3.5" x2="18" y2="12" />
        <line x1="18" y1="24" x2="18" y2="32.5" />
        <line x1="3.5" y1="18" x2="12" y2="18" />
        <line x1="24" y1="18" x2="32.5" y2="18" />
        <line x1="7.7" y1="7.7" x2="13.8" y2="13.8" />
        <line x1="22.2" y1="22.2" x2="28.3" y2="28.3" />
        <line x1="28.3" y1="7.7" x2="22.2" y2="13.8" />
        <line x1="13.8" y1="22.2" x2="7.7" y2="28.3" />
        <line x1="12.1" y1="4.7" x2="15.5" y2="12.5" strokeWidth="2.2" />
        <line x1="20.5" y1="23.5" x2="23.9" y2="31.3" strokeWidth="2.2" />
        <line x1="4.7" y1="23.9" x2="12.5" y2="20.5" strokeWidth="2.2" />
        <line x1="23.5" y1="15.5" x2="31.3" y2="12.1" strokeWidth="2.2" />
        <line x1="4.9" y1="12" x2="12.6" y2="15.4" strokeWidth="2.1" />
        <line x1="23.4" y1="20.6" x2="31.1" y2="24" strokeWidth="2.1" />
        <line x1="23.9" y1="4.7" x2="20.5" y2="12.5" strokeWidth="2.1" />
        <line x1="15.5" y1="23.5" x2="12.1" y2="31.3" strokeWidth="2.1" />
      </g>
    </svg>
  );
}

// Verified seal badge matching the Plugins directory
export function VerifiedSeal({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={className}
      aria-label="Verified"
    >
      <path
        d="M10 1.8l2.1 1.7 2.7-.2.8 2.6 2.4 1.2-.8 2.6.8 2.6-2.4 1.2-.8 2.6-2.7-.2L10 18.2l-2.1-1.7-2.7.2-.8-2.6L2 12.9l.8-2.6L2 7.7l2.4-1.2.8-2.6 2.7.2L10 1.8z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="none"
      />
      <path
        d="M7 10.2l2 2 4-4.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Audio waveform icon for composer
export function WaveformIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <line x1="4" y1="8.5" x2="4" y2="11.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <line x1="7" y1="5.5" x2="7" y2="14.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <line x1="10" y1="3.5" x2="10" y2="16.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <line x1="13" y1="6.5" x2="13" y2="13.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <line x1="16" y1="8.5" x2="16" y2="11.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

// Brand glyph badges for the Plugins directory
export function PluginLogo({ id }) {
  const logos = {
    'google-drive': (
      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0">
        <svg viewBox="0 0 32 32" className="w-7 h-7">
          <path d="M11.5 5L4 18l4.5 7.8L16 12.8 11.5 5z" fill="#0F9D58" />
          <path d="M11.5 5h9L28 18h-9L11.5 5z" fill="#F4B400" />
          <path d="M13 18h15l-4.5 7.8H8.5L13 18z" fill="#4285F4" />
        </svg>
      </div>
    ),
    gmail: (
      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0">
        <svg viewBox="0 0 32 32" className="w-7 h-7">
          <rect x="4" y="8" width="5" height="16" rx="1" fill="#4285F4" />
          <rect x="23" y="8" width="5" height="16" rx="1" fill="#34A853" />
          <path d="M4 9l12 9 12-9v-1a2 2 0 00-3.2-1.6L16 13 7.2 6.4A2 2 0 004 8v1z" fill="#EA4335" />
          <path d="M28 8l-5 4v12h5V8z" fill="#FBBC04" opacity="0.2" />
        </svg>
      </div>
    ),
    'google-calendar': (
      <div className="w-9 h-9 rounded-lg bg-[#1A73E8] flex items-center justify-center text-white font-bold text-xs shrink-0 border-t-4 border-[#4285F4]">
        <span className="tabular-nums">31</span>
      </div>
    ),
    'google-sheets': (
      <div className="w-9 h-9 rounded-lg bg-[#0F9D58] flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="white" strokeWidth="1.8">
          <rect x="4" y="5" width="16" height="14" rx="1.5" />
          <line x1="4" y1="10" x2="20" y2="10" />
          <line x1="4" y1="14.5" x2="20" y2="14.5" />
          <line x1="10" y1="10" x2="10" y2="19" />
        </svg>
      </div>
    ),
    'microsoft-365': (
      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0">
        <div className="grid grid-cols-2 gap-0.5 w-6 h-6">
          <div className="bg-[#F25022] rounded-[1px]" />
          <div className="bg-[#7FBA00] rounded-[1px]" />
          <div className="bg-[#00A4EF] rounded-[1px]" />
          <div className="bg-[#FFB900] rounded-[1px]" />
        </div>
      </div>
    ),
    canva: (
      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00C4CC] to-[#7D2AE8] flex items-center justify-center text-white font-serif italic font-semibold text-lg shrink-0">
        C
      </div>
    ),
    slack: (
      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0">
        <svg viewBox="0 0 32 32" className="w-7 h-7">
          <rect x="13" y="4" width="4" height="11" rx="2" fill="#36C5F0" />
          <rect x="18" y="13" width="10" height="4" rx="2" fill="#2EB67D" />
          <rect x="15" y="17" width="4" height="11" rx="2" fill="#ECB22E" />
          <rect x="4" y="15" width="10" height="4" rx="2" fill="#E01E5A" />
        </svg>
      </div>
    ),
    notion: (
      <div className="w-9 h-9 rounded-lg bg-[#F5F4F0] text-[#191918] flex items-center justify-center font-serif font-bold text-lg shrink-0 border border-black/10">
        N
      </div>
    ),
    github: (
      <div className="w-9 h-9 rounded-lg bg-[#F5F4F0] text-[#191918] flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      </div>
    ),
    'google-docs': (
      <div className="w-9 h-9 rounded-lg bg-[#4285F4] flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="white" strokeWidth="1.9" strokeLinecap="round">
          <line x1="7" y1="8" x2="17" y2="8" />
          <line x1="7" y1="12" x2="17" y2="12" />
          <line x1="7" y1="16" x2="13" y2="16" />
        </svg>
      </div>
    ),
    modal: (
      <div className="w-9 h-9 rounded-lg bg-[#0F2918] flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#4ADE80">
          <polygon points="4,17 9,7 14,17" />
          <polygon points="11,17 15,9 20,17" fill="#22C55E" />
        </svg>
      </div>
    ),
    'runway-dev': (
      <div className="w-9 h-9 rounded-lg bg-white text-[#191918] flex items-center justify-center font-bold text-lg shrink-0">
        R
      </div>
    ),
    bitdefender: (
      <div className="w-9 h-9 rounded-lg bg-[#E51A22] text-white flex items-center justify-center font-bold text-lg shrink-0">
        B
      </div>
    ),
    taskaid: (
      <div className="w-9 h-9 rounded-lg bg-[#2B271D] text-[#F5C542] flex items-center justify-center font-bold text-lg shrink-0">
        ✦
      </div>
    ),
    mailprobe: (
      <div className="w-9 h-9 rounded-lg bg-[#4F46E5] text-white flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      </div>
    ),
    patchstack: (
      <div className="w-9 h-9 rounded-lg bg-[#1F2D14] flex items-center justify-center shrink-0">
        <div className="w-5 h-4 flex flex-col gap-0.5">
          <div className="h-1.5 bg-[#84CC16] rounded-[1px] w-4" />
          <div className="h-1.5 bg-[#A3E635] rounded-[1px] w-5 self-end" />
        </div>
      </div>
    ),
    turf: (
      <div className="w-9 h-9 rounded-lg bg-[#059669] text-white flex items-center justify-center font-bold text-xl shrink-0">
        +
      </div>
    ),
    'human-design': (
      <div className="w-9 h-9 rounded-lg bg-[#242422] border border-[#3A3A36] text-[#F5C542] flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="5" y="5" width="14" height="14" rx="2" stroke="#57534E" />
          <circle cx="12" cy="12" r="3.5" fill="#F5C542" stroke="none" />
        </svg>
      </div>
    ),
    mailopoly: (
      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#C026D3] text-white flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 8l8 5 8-5v9a2 2 0 01-2 2H6a2 2 0 01-2-2V8z" />
          <path d="M4 8l8-4 8 4" />
        </svg>
      </div>
    ),
    godot: (
      <div className="w-9 h-9 rounded-lg bg-[#163447] text-[#38BDF8] flex items-center justify-center font-bold text-lg shrink-0">
        P
      </div>
    ),
  };

  return (
    logos[id] || (
      <div className="w-9 h-9 rounded-lg bg-[#2D2D2A] text-[#E8E7E1] flex items-center justify-center font-semibold text-sm shrink-0">
        {(id || '?').slice(0, 1).toUpperCase()}
      </div>
    )
  );
}
