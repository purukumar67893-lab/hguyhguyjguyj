import React, { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';

const TOP_SHOWCASE = [
  {
    id: 'snowy-village',
    title: 'Glowing snowy village',
    author: 'Anthropic',
    image: '/src/assets/images/explore_snowy_village_1798483371253.jpg',
    description: 'Build an interactive paper-craft winter diorama with glowing windows, gently falling snow, and a working clock tower in HTML and SVG.',
    prompt: 'Create a single-file interactive HTML/CSS/SVG miniature glowing snowy village diorama with softly falling snow, clickable cottage lights, and a twilight clock tower.',
  },
  {
    id: 'gingerbread-feeder',
    title: 'Gingerbread bird feeder',
    author: 'Anthropic',
    image: '/src/assets/images/explore_gingerbread_feeder_1798483371444.jpg',
    description: 'A cozy backyard birdwatching simulation where cardinals and finches visit your frosted gingerbread house.',
    prompt: 'Create an interactive HTML/Canvas cozy winter bird feeder simulation featuring animated red cardinals and golden finches visiting a frosted gingerbread feeder.',
  },
  {
    id: 'shy-octopus',
    title: 'Shy octopus',
    author: 'Dan Fein',
    image: '/src/assets/images/explore_shy_octopus_1798483373328.jpg',
    description: 'An expressive desk-buddy animation where a curious little octopus peeks out of its tin can shell and reacts to your cursor.',
    prompt: 'Build a charming interactive HTML/SVG desk companion where a cute orange octopus peeks out of a tin can and follows the cursor shyly.',
  },
];

const LITTLE_WINS = {
  id: 'little-wins',
  title: 'Little Wins',
  author: 'pete',
  image: '/src/assets/images/explore_little_wins_1798483372249.jpg',
  description: 'An old manager told me to keep a folder of screenshots called Little Wins. So I turned it into a little desktop journal to drag them into and flip through!',
  prompt: 'Build a single-file interactive "Little Wins" desktop diary web app where users can add note cards, attach dates, flip through pages, and save entries locally.',
};

const GAMES_MAIN = {
  id: 'gingerbread-house',
  title: 'Gingerbread House Builder',
  author: 'Anthropic',
  image: '/src/assets/images/explore_gingerbread_house_1798483371235.jpg',
  description: 'Decorate a frosted gingerbread house with gumdrops, swirling icing, candy canes, and warm glowing windows.',
  prompt: 'Build an interactive HTML/SVG Gingerbread House Builder where users can click to place colorful gumdrops, candy canes, icing swirls, and toggle glowing window lights.',
};

const GAMES_SIDE = {
  id: 'direct-cartoon',
  title: 'Direct Your Own Cartoon',
  author: 'Janelle Ghanem',
  image: '/src/assets/images/explore_direct_cartoon_1798483372956.jpg',
  description: 'Type a goofy prompt and watch a vintage TV set play your custom mini-cartoon storyboard.',
  prompt: 'Build an interactive retro CRT TV cartoon storyboard generator in a single HTML file where users enter a silly premise and step through animated scenes.',
};

const MODELS_SHOWCASE = [
  {
    id: 'puzzle-craft',
    title: 'Interactive Visuals',
    subtitle: 'Complex spatial layouts & SVG craft',
    accent: 'from-[#1D4E89] via-[#2B7A78] to-[#D97757]',
    prompt: 'Build an interactive jigsaw puzzle mini-game with crisp geometric SVG tiles in a single HTML file.',
  },
  {
    id: 'logistics-sim',
    title: 'Systems & Simulation',
    subtitle: 'Physics, logistics, and real-time dashboards',
    accent: 'from-[#0F2A43] via-[#1C4B72] to-[#C25934]',
    prompt: 'Build an interactive container port logistics simulator dashboard showing cargo ships, cranes, and throughput metrics.',
  },
  {
    id: 'ceramics-studio',
    title: 'Tactile Design',
    subtitle: 'Warm typography & editorial composition',
    accent: 'from-[#3B423D] via-[#525E57] to-[#8C7B65]',
    prompt: 'Design an editorial ceramic studio lookbook webpage with warm serif typography and interactive glaze selector.',
  },
  {
    id: 'bio-diagram',
    title: 'Scientific Diagrams',
    subtitle: 'Annotated cells, formulas, and explanations',
    accent: 'from-[#1E3A5F] via-[#3A506B] to-[#5BC0BE]',
    prompt: 'Create an interactive labeled SVG diagram of a eukaryotic cell where clicking each organelle displays a clear explanation.',
  },
];

export function ExploreView({ onStartFromPrompt, onOpenProfile }) {
  const [previewItem, setPreviewItem] = useState(null);

  return (
    <div className="h-full overflow-y-auto px-8 lg:px-14 py-9">
      <div className="max-w-6xl mx-auto space-y-10 pb-14">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <h1 className="font-serif-display text-[32px] font-medium text-[var(--text-primary)]">
            Explore
          </h1>
          <button
            onClick={onOpenProfile}
            className="px-4 py-2 rounded-lg text-[13.5px] font-medium bg-[var(--cta-bg)] text-[var(--cta-text)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            Create profile
          </button>
        </div>

        {/* Top 3 Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TOP_SHOWCASE.map((item) => (
            <button
              key={item.id}
              onClick={() => setPreviewItem(item)}
              className="text-left group"
            >
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] group-hover:border-[var(--border-strong)] transition-colors">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="mt-2.5 text-[14.5px] font-semibold text-[var(--text-primary)]">
                {item.title}
              </div>
              <div className="text-[13px] text-[var(--text-muted)]">{item.author}</div>
            </button>
          ))}
        </div>

        {/* Featured Editorial Banner: Little Wins */}
        <div className="rounded-2xl overflow-hidden bg-[#7D2220] grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[300px]">
          <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between text-[#FAF5F0]">
            <div>
              <h2 className="font-serif-display text-[32px] font-semibold leading-tight mb-3">
                {LITTLE_WINS.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#FAF5F0]/88 max-w-[34ch]">
                {LITTLE_WINS.description}
              </p>
            </div>
            <div className="mt-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[11px] font-semibold">
                  P
                </div>
                <span className="text-[13.5px] text-[#FAF5F0]/90">{LITTLE_WINS.author}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setPreviewItem(LITTLE_WINS)}
                  className="px-4 py-2 rounded-lg bg-[#FAF5F0] text-[#1A1917] text-[13.5px] font-medium hover:bg-white transition-colors"
                >
                  Open
                </button>
                <button
                  onClick={() => onStartFromPrompt(LITTLE_WINS.prompt)}
                  className="px-4 py-2 rounded-lg bg-white/15 text-[#FAF5F0] text-[13.5px] font-medium hover:bg-white/25 transition-colors"
                >
                  Make your own
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 relative min-h-[240px]">
            <img
              src={LITTLE_WINS.image}
              alt={LITTLE_WINS.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Games to gather around */}
        <section>
          <div className="mb-4">
            <h2 className="text-[20px] font-semibold text-[var(--text-primary)]">
              Games to gather around
            </h2>
            <p className="text-[13.5px] text-[var(--text-muted)]">
              For a full house and a free afternoon.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <button
              onClick={() => setPreviewItem(GAMES_MAIN)}
              className="lg:col-span-8 text-left group flex flex-col"
            >
              <div className="flex-1 min-h-[300px] rounded-2xl overflow-hidden bg-[#6BB5E8] border border-[var(--border-subtle)]">
                <img
                  src={GAMES_MAIN.image}
                  alt={GAMES_MAIN.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="mt-2.5 text-[14.5px] font-semibold text-[var(--text-primary)]">
                {GAMES_MAIN.title}
              </div>
              <div className="text-[13px] text-[var(--text-muted)]">{GAMES_MAIN.author}</div>
            </button>

            <div className="lg:col-span-4 flex flex-col gap-5">
              <button
                onClick={() => setPreviewItem(GAMES_SIDE)}
                className="text-left group"
              >
                <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#3D2E14] border border-[var(--border-subtle)]">
                  <img
                    src={GAMES_SIDE.image}
                    alt={GAMES_SIDE.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="mt-2.5 text-[14.5px] font-semibold text-[var(--text-primary)]">
                  {GAMES_SIDE.title}
                </div>
                <div className="text-[13px] text-[var(--text-muted)]">{GAMES_SIDE.author}</div>
              </button>

              <button
                onClick={() =>
                  onStartFromPrompt('Build a retro North Pole Arcade game collection with a playable pixel snowball toss mini-game in a single HTML file.')
                }
                className="flex-1 min-h-[116px] rounded-2xl p-5 text-left bg-gradient-to-br from-[#0F241B] via-[#133326] to-[#1A4A36] border border-[#245A43]/60 hover:border-[#34D399]/60 transition-colors flex flex-col justify-between"
              >
                <div className="text-[20px] font-bold tracking-tight">
                  <span className="text-[#F8FAFC]">North Pole </span>
                  <span className="text-[#FBBF24]">Arcade</span>
                </div>
                <div className="flex items-center justify-between text-[12.5px] text-[#A7F3D0]">
                  <span>Holiday mini-games</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* Meet the models */}
        <section>
          <div className="mb-4">
            <h2 className="text-[20px] font-semibold text-[var(--text-primary)]">
              Meet the models
            </h2>
            <p className="text-[13.5px] text-[var(--text-muted)]">
              See what the newest Claude models can do.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MODELS_SHOWCASE.map((card) => (
              <button
                key={card.id}
                onClick={() => onStartFromPrompt(card.prompt)}
                className="text-left group"
              >
                <div
                  className={`h-[140px] rounded-2xl bg-gradient-to-br ${card.accent} p-4 flex flex-col justify-end relative overflow-hidden border border-white/10`}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                  <div className="relative z-10">
                    <div className="text-[15px] font-semibold text-white">
                      {card.title}
                    </div>
                    <div className="text-[12px] text-white/80 mt-0.5">
                      {card.subtitle}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Preview / launch modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden shadow-2xl animate-modalPop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-black">
              <img
                src={previewItem.image}
                alt={previewItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setPreviewItem(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-black/80"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6">
              <h3 className="font-serif-display text-[24px] text-[var(--text-primary)]">
                {previewItem.title}
              </h3>
              <p className="text-[13px] text-[var(--text-muted)] mb-3">
                By {previewItem.author}
              </p>
              <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed mb-6">
                {previewItem.description}
              </p>
              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => setPreviewItem(null)}
                  className="px-4 py-2 rounded-lg text-[13.5px] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)]"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const prompt = previewItem.prompt;
                    setPreviewItem(null);
                    onStartFromPrompt(prompt);
                  }}
                  className="px-4 py-2 rounded-lg text-[13.5px] font-medium bg-[var(--cta-bg)] text-[var(--cta-text)] hover:opacity-90"
                >
                  Build in new chat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
