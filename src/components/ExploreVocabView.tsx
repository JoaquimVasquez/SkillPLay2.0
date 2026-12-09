import React, { useState } from 'react';
import {
  Volume2,
  BookOpen,
  Play,
  Search,
  Sparkles,
  Bookmark,
  BookmarkCheck,
  X,
  Gauge,
  Languages,
  School,
  Users2,
  Compass,
} from 'lucide-react';
import { STORIES, VOCABULARY_LIST } from '../data/mockData';
import { speakPortuguese } from '../lib/speech';
import { playTapSound } from '../lib/soundFx';

interface ExploreVocabViewProps {
  initialFilter?: string;
  onSelectStory: (storyId: string) => void;
}

export default function ExploreVocabView({
  initialFilter = 'Todos',
  onSelectStory,
}: ExploreVocabViewProps) {
  const [activeTab, setActiveTab] = useState<'dictionary' | 'stories'>('dictionary');
  const [activeFilter, setActiveFilter] = useState<string>(initialFilter);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [speechRate, setSpeechRate] = useState<number>(0.9);
  const [speakingWordId, setSpeakingWordId] = useState<string | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('skillplay_bookmarked_words');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const filters = ['Todos', 'Na Escola', 'Convivência', 'Cotidiano', 'Favoritas'];

  const toggleBookmark = (id: string) => {
    playTapSound();
    setBookmarkedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      localStorage.setItem('skillplay_bookmarked_words', JSON.stringify(next));
      return next;
    });
  };

  const filteredStories = STORIES.filter((s) => {
    if (activeFilter === 'Favoritas') return true;
    if (activeFilter === 'Todos') return true;
    return s.category === activeFilter;
  });

  const filteredVocab = VOCABULARY_LIST.filter((v) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        v.wordPT.toLowerCase().includes(q) ||
        v.wordES.toLowerCase().includes(q) ||
        v.examplePT.toLowerCase().includes(q);
      if (!matchesSearch) return false;
    }

    if (activeFilter === 'Favoritas') {
      return bookmarkedIds.includes(v.id);
    }
    if (activeFilter === 'Todos') return true;
    return v.category === activeFilter;
  });

  const handlePlayWordAudio = (wordId: string, textToSpeak: string) => {
    setSpeakingWordId(wordId);
    speakPortuguese(textToSpeak, {
      rate: speechRate,
      onEnd: () => setSpeakingWordId(null),
    });
  };

  return (
    <div className="min-h-full p-5 bg-[#F6F7FB] text-[#252543] space-y-4 pb-24">
      {/* Standardized Header */}
      <div className="pt-1 flex items-start justify-between gap-2">
        <div>
          <h1 className="font-display text-xl font-bold text-[#252543] leading-none tracking-[-0.025em]">
            Explorar
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Palavras e histórias em português
          </p>
        </div>

        {/* Speed rate toggle with Liquid Glass effect */}
        <button
          onClick={() => {
            playTapSound();
            setSpeechRate((r) => (r === 0.9 ? 0.72 : 0.9));
          }}
          className="w-9 h-9 rounded-full liquid-glass-btn text-xs font-extrabold text-slate-700 active:scale-95 transition-all shrink-0 cursor-pointer hover:border-[#BDBDEB] flex items-center justify-center"
          title="Velocidade da pronúncia em português"
        >
          <Gauge className="w-4 h-4 text-[#5B5BD6]" />
        </button>
      </div>

      {/* Real-time Search Bar with Liquid Glass feel */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar palavra em português ou espanhol..."
          className="w-full pl-10 pr-9 py-3 rounded-2xl bg-white border border-slate-200/90 text-xs font-semibold text-[#1E1B4B] placeholder:text-slate-400 focus:outline-none focus:border-[#6C5CE7] focus:ring-2 focus:ring-purple-100 shadow-xs"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Pill Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => {
              playTapSound();
              setActiveFilter(f);
            }}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all shrink-0 active:scale-95 cursor-pointer ${
              activeFilter === f
                ? 'liquid-glass-primary text-white shadow-xs'
                : 'liquid-glass-btn text-slate-600 hover:border-[#6C5CE7]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Segment Switcher */}
      <div className="flex rounded-full bg-slate-200/60 p-1">
        <button
          onClick={() => {
            playTapSound();
            setActiveTab('dictionary');
          }}
          className={`flex-1 py-2 rounded-full text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'dictionary'
              ? 'bg-white text-[#1E1B4B] shadow-xs'
              : 'text-slate-500 hover:text-[#1E1B4B]'
          }`}
        >
          <Languages className="w-3.5 h-3.5 text-[#6C5CE7]" />
          <span>Dicionário Bilíngue ({filteredVocab.length})</span>
        </button>
        <button
          onClick={() => {
            playTapSound();
            setActiveTab('stories');
          }}
          className={`flex-1 py-2 rounded-full text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'stories'
              ? 'bg-white text-[#1E1B4B] shadow-xs'
              : 'text-slate-500 hover:text-[#1E1B4B]'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 text-[#6C5CE7]" />
          <span>Histórias ({filteredStories.length})</span>
        </button>
      </div>

      {/* View: Dicionário Visual de Bolso */}
      {activeTab === 'dictionary' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
              Expressões Práticas
            </span>
          </div>

          {filteredVocab.length === 0 ? (
            <div className="rounded-[28px] bg-white p-8 border border-slate-200 text-center space-y-2">
              <span className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <Search className="w-6 h-6" />
              </span>
              <h4 className="text-sm font-extrabold text-[#1E1B4B]">
                Nenhuma palavra encontrada
              </h4>
              <p className="text-xs text-slate-500">
                Tente ajustar os filtros ou a busca acima.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredVocab.map((item) => {
                const isSpeaking = speakingWordId === item.id;
                const isBookmarked = bookmarkedIds.includes(item.id);

                return (
                  <div
                    key={item.id}
                    className={`rounded-[26px] bg-white p-4 border transition-all flex flex-col gap-2 shadow-xs ${
                      isSpeaking
                        ? 'border-[#00B894] ring-2 ring-emerald-100 shadow-md'
                        : 'border-slate-200/90 hover:border-purple-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="inline-block px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-[10px] font-extrabold border border-emerald-200">
                          BR
                        </span>
                        <span className="text-base font-extrabold text-[#1E1B4B]">
                          {item.wordPT}
                        </span>
                        <span className="text-xs text-slate-300 font-bold">=</span>
                        <span className="inline-block px-2 py-0.5 rounded-md bg-purple-50 text-[#6C5CE7] text-[10px] font-extrabold border border-purple-200">
                          ES
                        </span>
                        <span className="text-sm font-bold text-[#6C5CE7]">
                          {item.wordES}
                        </span>
                      </div>

                      {/* Right actions: Bookmark + Audio Liquid Glass Button */}
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => toggleBookmark(item.id)}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-slate-300 hover:text-amber-500 active:scale-90 transition-all cursor-pointer"
                          title="Favoritar palavra"
                        >
                          {isBookmarked ? (
                            <BookmarkCheck className="w-4 h-4 text-amber-500 fill-amber-500" />
                          ) : (
                            <Bookmark className="w-4 h-4" />
                          )}
                        </button>

                        <button
                          onClick={() =>
                            handlePlayWordAudio(item.id, `${item.wordPT}. ${item.examplePT}`)
                          }
                          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all active:scale-90 cursor-pointer ${
                            isSpeaking
                              ? 'liquid-glass-emerald text-white scale-105 shadow-md'
                              : 'liquid-glass-btn text-[#6C5CE7] hover:border-[#6C5CE7]'
                          }`}
                          title="Ouvir pronúncia"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Example phrase */}
                    <div className="rounded-xl bg-[#FDFBF7] p-3 border border-slate-100">
                      <p className="text-xs text-slate-800 font-semibold leading-relaxed">
                        "{item.examplePT}"
                      </p>
                      <p className="text-[11px] text-slate-400 italic mt-0.5">
                        "{item.exampleES}"
                      </p>
                    </div>

                    {/* Bottom wave animation if speaking */}
                    <div className="flex items-center justify-between text-[10px] text-slate-400 px-1">
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 font-bold text-slate-600">
                        {item.category}
                      </span>
                      {isSpeaking ? (
                        <span className="flex items-center gap-1 text-[#00B894] font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00B894] animate-ping" />
                          Reproduzindo em português...
                        </span>
                      ) : (
                        <span>Áudio nativo pt-BR</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* View: Histórias Interativas */}
      {activeTab === 'stories' && (
        <div className="space-y-3">
          <div className="px-1">
            <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
              Aventuras Interativas Disponíveis
            </span>
          </div>

          <div className="space-y-3">
            {filteredStories.map((story) => (
              <div
                key={story.id}
                className="rounded-[28px] bg-white p-5 border border-slate-200/90 shadow-xs flex flex-col gap-3 hover:border-purple-200 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span
                      className="inline-block px-3 py-0.5 rounded-full text-[10px] font-extrabold text-[#1E1B4B]"
                      style={{ backgroundColor: story.categoryColor }}
                    >
                      {story.category}
                    </span>
                    <h3 className="text-base font-extrabold text-[#1E1B4B]">
                      {story.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {story.subtitle}
                    </p>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center text-indigo-600">
                    {story.category === 'Na Escola' ? (
                      <School className="w-6 h-6 stroke-[2.2]" />
                    ) : story.category === 'Convivência' ? (
                      <Users2 className="w-6 h-6 stroke-[2.2]" />
                    ) : (
                      <Compass className="w-6 h-6 stroke-[2.2] text-amber-600" />
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span className="text-xs font-extrabold text-slate-400">
                    {story.scenes.length} Cenas • {story.durationMinutes} min
                  </span>

                  <button
                    onClick={() => {
                      playTapSound();
                      onSelectStory(story.id);
                    }}
                    className="flex items-center gap-1.5 px-5 py-2.5 rounded-full liquid-glass-primary text-white text-xs font-extrabold shadow-sm active:scale-95 transition-all cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Iniciar História</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
