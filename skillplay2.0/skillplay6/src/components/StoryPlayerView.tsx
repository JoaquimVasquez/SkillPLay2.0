import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  Volume2,
  VolumeX,
  Check,
  ArrowRight,
  Sparkles,
  Lightbulb,
  Star,
  Zap,
  Globe,
  Languages,
} from 'lucide-react';
import { InteractiveStory, StoryChoice, HighlightedWord, ChildChoiceLog } from '../types';
import { speakPortuguese, stopSpeech } from '../lib/speech';
import { recordChildChoice } from '../services/choiceLogService';
import { playTapSound, playSuccessChime } from '../lib/soundFx';
import SceneIllustration from './SceneIllustrations';

interface StoryPlayerViewProps {
  story: InteractiveStory;
  childName: string;
  childId?: string;
  initialSceneIndex: number;
  onBack: () => void;
  onFinishStory: (completedStory: InteractiveStory, choicesMade: ChildChoiceLog[], practicedWords: string[]) => void;
  onSceneCommitted: (storyId: string, nextSceneIndex: number) => void;
}

type PhaseType = 'reading' | 'choosing' | 'feedback';

export default function StoryPlayerView({
  story,
  childName,
  childId,
  initialSceneIndex,
  onBack,
  onFinishStory,
  onSceneCommitted,
}: StoryPlayerViewProps) {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(initialSceneIndex);
  const [selectedChoice, setSelectedChoice] = useState<StoryChoice | null>(null);
  const [activeWordPopup, setActiveWordPopup] = useState<HighlightedWord | null>(null);
  const [recordedLogs, setRecordedLogs] = useState<ChildChoiceLog[]>([]);
  const [isReadingAudio, setIsReadingAudio] = useState(false);
  const [phase, setPhase] = useState<PhaseType>('reading');
  const [xpGained, setXpGained] = useState(0);
  const [showFeedbackOverlay, setShowFeedbackOverlay] = useState(false);
  const [sceneKey, setSceneKey] = useState(0);
  const [showSpanishChoices, setShowSpanishChoices] = useState(false);
  const [activeSpeakingChoiceId, setActiveSpeakingChoiceId] = useState<string | null>(null);
  const [practicedWords, setPracticedWords] = useState<Set<string>>(new Set());
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scene = story.scenes[currentSceneIndex];
  const totalScenes = story.scenes.length;
  const isLastScene = currentSceneIndex === totalScenes - 1;

  // Auto-enter choosing phase after reading
  useEffect(() => {
    setPhase('reading');
    setSelectedChoice(null);
    setActiveWordPopup(null);
    stopSpeech();
    setIsReadingAudio(false);
    setActiveSpeakingChoiceId(null);
  }, [currentSceneIndex, sceneKey]);

  useEffect(() => {
    setCurrentSceneIndex(Math.min(initialSceneIndex, story.scenes.length - 1));
    setPracticedWords(new Set());
  }, [story.id, initialSceneIndex, story.scenes.length]);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
      stopSpeech();
    };
  }, []);

  const handleReadScene = () => {
    if (isReadingAudio) {
      stopSpeech();
      setIsReadingAudio(false);
      return;
    }
    playTapSound();
    setIsReadingAudio(true);
    speakPortuguese(`${scene.title}. ${scene.storyTextPT}`, {
      onEnd: () => setIsReadingAudio(false),
    });
  };

  const handleSpeakQuestion = () => {
    playTapSound();
    speakPortuguese(scene.questionPrompt);
  };

  const handleSpeakWord = (word: HighlightedWord) => {
    playTapSound();
    setPracticedWords((current) => new Set(current).add(word.wordPT));
    speakPortuguese(word.wordPT);
  };

  const handleSpeakChoice = (e: React.MouseEvent, choice: StoryChoice) => {
    e.stopPropagation();
    playTapSound();
    setActiveSpeakingChoiceId(choice.id);
    speakPortuguese(choice.text, {
      onEnd: () => setActiveSpeakingChoiceId(null),
    });
  };

  const handleSelectChoice = (choice: StoryChoice) => {
    if (phase !== 'reading') return;
    playSuccessChime();
    setSelectedChoice(choice);
    setPhase('choosing');
  };

  const handleConfirmChoice = async () => {
    if (!selectedChoice) return;
    playTapSound();
    setPhase('feedback');
    setXpGained(selectedChoice.xpBonus ?? 20);
    setShowFeedbackOverlay(true);

    const newLog = await recordChildChoice({
      childId,
      storyId: story.id,
      storyTitle: story.title,
      sceneTitle: scene.title,
      choiceText: selectedChoice.text,
      translationES: selectedChoice.translationES,
      badgeType: selectedChoice.badgeType,
      competencyTag: selectedChoice.competencyTag,
      xpBonus: selectedChoice.xpBonus,
      pedagogicalFeedback: selectedChoice.pedagogicalFeedback,
      pedagogicalFeedbackES: selectedChoice.pedagogicalFeedbackES,
      childName,
    });

    const updatedLogs = [...recordedLogs, newLog];
    setRecordedLogs(updatedLogs);

    feedbackTimerRef.current = setTimeout(() => {
      setShowFeedbackOverlay(false);
      if (isLastScene) {
        onFinishStory(story, updatedLogs, Array.from(practicedWords));
      } else {
        const nextSceneIndex = currentSceneIndex + 1;
        setCurrentSceneIndex(nextSceneIndex);
        onSceneCommitted(story.id, nextSceneIndex);
        setSceneKey((k) => k + 1);
        setPhase('reading');
      }
    }, 2000);
  };

  // Render text with clickable highlighted badges
  const renderHighlightedStoryText = (text: string, words: HighlightedWord[]) => {
    let parts: (string | HighlightedWord)[] = [text];

    words.forEach((hw) => {
      const nextParts: (string | HighlightedWord)[] = [];
      parts.forEach((part) => {
        if (typeof part === 'string') {
          const split = part.split(new RegExp(`(${hw.wordPT})`, 'i'));
          split.forEach((s) => {
            if (s.toLowerCase() === hw.wordPT.toLowerCase()) {
              nextParts.push(hw);
            } else if (s) {
              nextParts.push(s);
            }
          });
        } else {
          nextParts.push(part);
        }
      });
      parts = nextParts;
    });

    return (
      <p className="text-[16px] text-slate-800 leading-[1.75] font-semibold">
        {parts.map((p, idx) => {
          if (typeof p === 'string') {
            return <span key={idx}>{p}</span>;
          }
          const isGreen = p.color === 'green';
          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setActiveWordPopup(activeWordPopup?.wordPT === p.wordPT ? null : p);
                handleSpeakWord(p);
              }}
              className={`inline-flex items-center gap-1 mx-1 px-3 py-1 rounded-xl text-[15px] font-extrabold transition-all active:scale-95 cursor-pointer shadow-xs ${
                isGreen
                  ? 'bg-[#D1FAE5] text-[#065F46] border border-[#A7F3D0] hover:bg-[#A7F3D0]'
                  : 'bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] hover:bg-[#FDE68A]'
              }`}
            >
              <span>{p.wordPT}</span>
              <Globe className="w-3.5 h-3.5 opacity-70" />
            </button>
          );
        })}
      </p>
    );
  };

  return (
    <div className="min-h-full flex flex-col bg-[#FDFBF7] text-[#1E1B4B] relative overflow-hidden">

      {/* XP Feedback Overlay */}
      {showFeedbackOverlay && selectedChoice && (
        <div className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="animate-xp-pop flex flex-col items-center gap-3">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center shadow-2xl ${
              selectedChoice.badgeType === 'positive'
                ? 'bg-gradient-to-br from-[#00B894] to-[#00cba0]'
                : 'bg-gradient-to-br from-[#6C5CE7] to-[#8075ff]'
            }`}>
              {selectedChoice.badgeType === 'positive'
                ? <Check className="w-12 h-12 text-white stroke-[3]" />
                : <Star className="w-12 h-12 text-white" />
              }
            </div>
            <div className={`px-6 py-2.5 rounded-full font-extrabold text-lg text-white shadow-lg ${
              selectedChoice.badgeType === 'positive'
                ? 'bg-gradient-to-r from-[#00B894] to-[#00cba0]'
                : 'bg-gradient-to-r from-[#6C5CE7] to-[#8075ff]'
            }`}>
              <span className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                +{xpGained} XP
              </span>
            </div>
            <span className="text-sm font-bold text-slate-700 bg-white/95 px-5 py-2 rounded-full shadow-md border border-slate-100">
              {selectedChoice.badgeType === 'positive' ? 'Ótima escolha! ✨' : 'Continue tentando! 💪'}
            </span>
          </div>
        </div>
      )}

      {/* Minimalist Top Header */}
      <div className="px-5 pt-4 pb-2 space-y-2.5">
        <div className="flex items-center justify-between">
          <button
            onClick={() => {
              stopSpeech();
              playTapSound();
              onBack();
            }}
            className="w-10 h-10 rounded-full liquid-glass-btn flex items-center justify-center text-slate-700 hover:border-[#6C5CE7] active:scale-95 transition-all cursor-pointer shadow-xs"
            title="Voltar ao início"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="text-center flex-1 mx-3">
            <h2 className="text-xs font-extrabold text-[#1E1B4B] truncate">{story.title}</h2>
            <span className="text-[11px] font-extrabold text-[#6C5CE7]">
              Cena {currentSceneIndex + 1} de {totalScenes}
            </span>
          </div>

          {/* Voice Narrator button */}
          <button
            onClick={handleReadScene}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-90 cursor-pointer shadow-xs ${
              isReadingAudio
                ? 'liquid-glass-emerald text-white animate-audio-pulse'
                : 'liquid-glass-btn text-[#6C5CE7]'
            }`}
            title={isReadingAudio ? 'Parar leitura' : 'Ouvir toda a história'}
          >
            {isReadingAudio ? (
              <VolumeX className="w-5 h-5" />
            ) : (
              <Volume2 className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Clean Progress Line */}
        <div className="flex gap-2 items-center">
          {Array.from({ length: totalScenes }).map((_, idx) => (
            <div
              key={idx}
              className={`h-2 flex-1 rounded-full transition-all duration-500 ${
                idx < currentSceneIndex
                  ? 'bg-[#6C5CE7]'
                  : idx === currentSceneIndex
                  ? 'liquid-glass-primary'
                  : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Story Content — Streamlined, No Clutter */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-6 space-y-3.5">

        {/* Scene Illustration — Visual centerpiece without noisy telemetry tags */}
        <div className="story-scene-enter">
          <SceneIllustration type={scene.illustrationType} />
        </div>

        {/* Reading Card — Warm Speech Bubble feel */}
        <div className="rounded-[28px] bg-white p-5 border border-slate-200/80 shadow-xs space-y-3 story-content-enter">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              {renderHighlightedStoryText(scene.storyTextPT, scene.highlightedWords)}
            </div>
          </div>

          {/* Floating Translation Mini-card (when tapped) */}
          {activeWordPopup && (
            <div className="rounded-2xl border border-[#00B894] bg-[#E8FDF5] p-3 shadow-sm word-popup-enter flex items-center justify-between">
              <div className="space-y-0.5 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-[#065F46]">
                    🇧🇷 {activeWordPopup.wordPT}
                  </span>
                  <span className="text-slate-400 font-bold text-xs">=</span>
                  <span className="text-xs font-extrabold text-[#00B894]">
                    🇪🇸 {activeWordPopup.wordES}
                  </span>
                </div>
                <p className="text-xs text-slate-600 font-medium leading-snug">
                  {activeWordPopup.definitionPT}
                </p>
              </div>
              <button
                onClick={() => handleSpeakWord(activeWordPopup)}
                className="w-9 h-9 rounded-full liquid-glass-emerald text-white flex items-center justify-center shrink-0 ml-3 active:scale-90 cursor-pointer shadow-xs"
                title="Ouvir pronúncia"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Choices Section — Clean, Human, Delightful */}
        <div className="space-y-3 pt-1">
          {/* Question Prompt with Audio & Spanish Help */}
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2 flex-1">
              <div className="w-7 h-7 rounded-full bg-[#F1EEFF] text-[#6C5CE7] flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-extrabold text-[#1E1B4B]">
                {scene.questionPrompt}
              </h3>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={handleSpeakQuestion}
                className="w-7 h-7 rounded-full bg-slate-100 text-slate-500 hover:text-[#6C5CE7] flex items-center justify-center transition-colors cursor-pointer"
                title="Ouvir pergunta"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => {
                  playTapSound();
                  setShowSpanishChoices((prev) => !prev);
                }}
                className={`px-2.5 py-1 rounded-full text-xs font-extrabold flex items-center gap-1 transition-all cursor-pointer ${
                  showSpanishChoices
                    ? 'bg-[#E8FDF5] text-[#00B894] border border-[#00B894]/40 shadow-xs'
                    : 'bg-slate-100 text-slate-500 hover:text-[#6C5CE7]'
                }`}
                title="Ajuda em espanhol"
              >
                <Languages className="w-3.5 h-3.5" />
                <span>{showSpanishChoices ? '🇪🇸 Ativo' : '🇪🇸 Ajuda'}</span>
              </button>
            </div>
          </div>

          {/* Clean Choice Cards — Without noisy adult metadata tags */}
          <div className="space-y-2.5">
            {scene.choices.map((choice) => {
              const isSelected = selectedChoice?.id === choice.id;
              const isSpeakingThis = activeSpeakingChoiceId === choice.id;

              return (
                <div
                  key={choice.id}
                  onClick={() => handleSelectChoice(choice)}
                  className={`w-full p-4 rounded-[22px] transition-all cursor-pointer active:scale-[0.98] flex items-center justify-between gap-3 shadow-xs ${
                    isSelected
                      ? 'border-2 border-[#00B894] bg-[#E8FDF5] shadow-md ring-2 ring-emerald-100'
                      : 'border border-slate-200/90 bg-white hover:border-[#6C5CE7]/50'
                  }`}
                >
                  <div className="flex-1 space-y-1">
                    <p className={`text-[15px] font-bold leading-snug ${
                      isSelected ? 'text-[#065F46]' : 'text-[#1E1B4B]'
                    }`}>
                      {choice.text}
                    </p>

                    {(showSpanishChoices || isSelected) && choice.translationES && (
                      <p className="text-xs text-slate-500 font-semibold italic flex items-center gap-1 pt-0.5">
                        <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 not-italic">
                          ES
                        </span>
                        <span>"{choice.translationES}"</span>
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {/* Audio speech button for choice */}
                    <button
                      type="button"
                      onClick={(e) => handleSpeakChoice(e, choice)}
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                        isSpeakingThis
                          ? 'bg-[#00B894] text-white animate-pulse'
                          : 'bg-slate-100 text-slate-500 hover:text-[#6C5CE7] hover:bg-[#F1EEFF]'
                      }`}
                      title="Ouvir opção"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>

                    {/* Selection Checkmark */}
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                      isSelected
                        ? 'liquid-glass-emerald text-white shadow-xs'
                        : 'border-2 border-slate-200 bg-white'
                    }`}>
                      {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Confirm Button */}
          <button
            onClick={handleConfirmChoice}
            disabled={!selectedChoice || phase === 'feedback'}
            className={`w-full py-4 rounded-full font-extrabold text-sm flex items-center justify-center gap-2 transition-all mt-2 ${
              selectedChoice && phase !== 'feedback'
                ? 'liquid-glass-primary text-white shadow-lg active:scale-[0.98] cursor-pointer hover:brightness-110'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <span>{isLastScene ? 'Concluir História' : 'Confirmar e Avançar'}</span>
            <ArrowRight className="w-4.5 h-4.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
