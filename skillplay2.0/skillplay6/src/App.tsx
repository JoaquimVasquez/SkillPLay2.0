import React, { useState, useEffect } from 'react';
import { ActiveScreen, ChildProfile, InteractiveStory, ChildChoiceLog } from './types';
import { STORIES } from './data/mockData';
import {
  loadStoredChoiceLogs,
  clearChoiceLogs,
  syncProgressToSupabase,
} from './services/choiceLogService';
import { clearProfile, hasSavedProfile, loadProfile, saveProfile } from './services/profileService';
import { clearParentPin } from './services/parentAccessService';
import { clearSupabaseConfig } from './lib/supabase';
import { completeStoryProgress, saveStoryCheckpoint } from './services/learningProgressService';

// Views
import ProfileSetupView from './components/ProfileSetupView';
import StudentHomeView from './components/StudentHomeView';
import StudentProgressView from './components/StudentProgressView';
import ExploreVocabView from './components/ExploreVocabView';
import StoryPlayerView from './components/StoryPlayerView';
import StorySummaryView from './components/StorySummaryView';
import ParentGateView from './components/ParentGateView';
import ParentDashboardView from './components/ParentDashboardView';
import BottomNavBar from './components/BottomNavBar';

type ChildScreen = 'student_home' | 'explore_vocab' | 'student_progress';

export default function App() {
  const [screen, setScreen] = useState<ActiveScreen>(() =>
    hasSavedProfile() ? 'student_home' : 'profile_setup'
  );
  const [profile, setProfile] = useState<ChildProfile>(loadProfile);

  const [activeStory, setActiveStory] = useState<InteractiveStory>(
    () => STORIES.find((story) => story.id === profile.lastStoryId) || STORIES[0]
  );
  const [completedChoices, setCompletedChoices] = useState<ChildChoiceLog[]>([]);
  const [exploreFilter, setExploreFilter] = useState<string>('Todos');
  const [storyOrigin, setStoryOrigin] = useState<ChildScreen>('student_home');
  const [parentOrigin, setParentOrigin] = useState<ChildScreen>('student_home');

  // Real-time choice logs
  const [choiceLogs, setChoiceLogs] = useState<ChildChoiceLog[]>([]);

  useEffect(() => {
    const logs = loadStoredChoiceLogs();
    setChoiceLogs(logs);
  }, []);

  const refreshLogs = () => {
    const logs = loadStoredChoiceLogs();
    setChoiceLogs(logs);
  };

  const updateProfile = (newProfile: ChildProfile) => {
    setProfile(newProfile);
    try {
      saveProfile(newProfile);
    } catch {
      // A atualização em memória permanece disponível nesta sessão.
    }
    syncProgressToSupabase(newProfile);
  };

  // Reset session for a new field test student
  const handleResetSession = (name: string, age: number, language: 'ES' | 'EN' | 'PT' | 'OUTRO') => {
    const freshProfile: ChildProfile = {
      id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `child-${Date.now()}`,
      name,
      age,
      nativeLanguage: language,
      streakDays: 1,
      xp: 0,
      storiesCompletedCount: 0,
      wordsLearnedCount: 0,
      avatarId: 'capivara',
      completedStoryIds: [],
      lastStoryId: STORIES[0].id,
      adaptationStatus: 'Em Adaptação',
      competencies: {
        comunicacao: 0,
        compreensaoPT: 0,
        convivencia: 0,
      },
    };
    updateProfile(freshProfile);
    clearChoiceLogs();
    refreshLogs();
  };

  const handleResetApp = () => {
    clearChoiceLogs();
    clearProfile();
    clearParentPin();
    clearSupabaseConfig();
    setChoiceLogs([]);
    setProfile(loadProfile());
    setActiveStory(STORIES[0]);
    setCompletedChoices([]);
    setExploreFilter('Todos');
    setScreen('profile_setup');
  };

  // Screen transition handlers
  const handleProfileSetup = (name: string, avatarId: string) => {
    const freshProfile: ChildProfile = {
      ...loadProfile(),
      id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : 'child-' + Date.now(),
      name,
      avatarId,
      nativeLanguage: 'ES',
      streakDays: 1,
      xp: 0,
      storiesCompletedCount: 0,
      wordsLearnedCount: 0,
      completedStoryIds: [],
      practicedWordIds: [],
      lastStoryId: STORIES[0].id,
      adaptationStatus: 'Em Adaptação',
      competencies: { comunicacao: 0, compreensaoPT: 0, convivencia: 0 },
    };
    updateProfile(freshProfile);
    setScreen('student_home');
  };

  const handleSelectStory = (storyId: string, origin: ChildScreen) => {
    const target = STORIES.find((s) => s.id === storyId) || STORIES[0];
    setActiveStory(target);
    updateProfile({ ...profile, lastStoryId: target.id });
    setStoryOrigin(origin);
    setScreen('story_player');
  };

  const handleOpenExploreVocab = (filter?: string) => {
    if (filter) setExploreFilter(filter);
    setScreen('explore_vocab');
  };

  const handleStoryFinished = (story: InteractiveStory, choices: ChildChoiceLog[], practicedWords: string[]) => {
    setCompletedChoices(choices);
    refreshLogs();
    updateProfile(completeStoryProgress(profile, story, choices, practicedWords));
    setScreen('story_summary');
  };

  const handleStoryCheckpoint = (storyId: string, nextSceneIndex: number) => {
    updateProfile(saveStoryCheckpoint(profile, storyId, nextSceneIndex));
  };

  const handleParentGateSuccess = () => {
    refreshLogs();
    setScreen('parent_dashboard');
  };

  const handleOpenParentGate = (origin: ChildScreen) => {
    setParentOrigin(origin);
    setScreen('parent_gate');
  };

  // Determine if Bottom Nav should be visible (hidden during story gameplay for total immersion)
  const showBottomNav =
    screen === 'student_home' ||
    screen === 'explore_vocab' ||
    screen === 'student_progress';

  return (
    <div className="min-h-screen w-full bg-[#ECECF4] flex justify-center text-[#252543] font-sans antialiased selection:bg-[#5B5BD6] selection:text-white">
      <div className="w-full max-w-md min-h-screen bg-[#F6F7FB] flex flex-col relative shadow-[0_0_40px_rgba(43,45,80,0.08)] border-x border-white/70">
        
        {/* Dynamic Screen View with Fluid Keyed Enter Transition */}
        <div key={screen} className="flex-1 flex flex-col overflow-y-auto no-scrollbar animate-screen-enter">
          {screen === 'profile_setup' && <ProfileSetupView onComplete={handleProfileSetup} />}

          {screen === 'student_home' && (
            <StudentHomeView
              profile={profile}
              choiceLogs={choiceLogs}
              onOpenParentGate={() => handleOpenParentGate('student_home')}
              onSelectStory={(storyId) => handleSelectStory(storyId, 'student_home')}
              onOpenExploreVocab={handleOpenExploreVocab}
            />
          )}

          {screen === 'explore_vocab' && (
            <ExploreVocabView
              initialFilter={exploreFilter}
              onSelectStory={(storyId) => handleSelectStory(storyId, 'explore_vocab')}
            />
          )}

          {screen === 'student_progress' && (
            <StudentProgressView
              profile={profile}
              onOpenExplore={() => {
                setExploreFilter('Todos');
                setScreen('explore_vocab');
              }}
            />
          )}

          {screen === 'story_player' && (
            <StoryPlayerView
              story={activeStory}
              childName={profile.name}
              childId={profile.id}
              initialSceneIndex={profile.storyProgress?.storyId === activeStory.id ? profile.storyProgress.nextSceneIndex : 0}
              onBack={() => setScreen(storyOrigin)}
              onFinishStory={handleStoryFinished}
              onSceneCommitted={handleStoryCheckpoint}
            />
          )}

          {screen === 'story_summary' && (
            <StorySummaryView
              story={activeStory}
              choicesMade={completedChoices}
              profile={profile}
              onBackToHome={() => setScreen(storyOrigin)}
              onOpenExploreVocab={() => {
                setExploreFilter('Todos');
                setScreen('explore_vocab');
              }}
            />
          )}

          {screen === 'parent_gate' && (
            <ParentGateView
              onSuccess={handleParentGateSuccess}
              onBack={() => setScreen(parentOrigin)}
            />
          )}

          {screen === 'parent_dashboard' && (
            <ParentDashboardView
              profile={profile}
              choiceLogs={choiceLogs}
              onBackToStudent={() => setScreen(parentOrigin)}
              onResetSession={handleResetSession}
              onResetApp={handleResetApp}
            />
          )}
        </div>

        {/* Fixed Liquid Glass Bottom Navigation Dock */}
        {showBottomNav && (
          <BottomNavBar
            currentScreen={screen}
            onNavigate={(targetScreen) => {
              setScreen(targetScreen as ChildScreen);
            }}
          />
        )}
      </div>
    </div>
  );
}
