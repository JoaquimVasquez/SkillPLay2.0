export type ActiveScreen =
  | 'profile_setup'
  | 'student_home'
  | 'explore_vocab'
  | 'student_progress'
  | 'story_player'
  | 'story_summary'
  | 'parent_gate'
  | 'parent_dashboard';

export type CompetencyTag = 'Comunicação' | 'Socialização' | 'Vocabulário' | 'Acolhimento' | 'Convivência';

export type ChoiceBadgeType = 'positive' | 'hesitation';

export interface StoryChoice {
  id: string;
  text: string;
  translationES?: string;
  badgeType: ChoiceBadgeType;
  competencyTag: CompetencyTag;
  xpBonus: number;
  pedagogicalFeedback: string;
  pedagogicalFeedbackES?: string;
}

export interface HighlightedWord {
  wordPT: string;
  wordES: string;
  color: 'green' | 'yellow';
  definitionPT: string;
}

export interface StoryScene {
  id: string;
  sceneNumber: number;
  title: string;
  storyTextPT: string;
  highlightedWords: HighlightedWord[];
  questionPrompt: string;
  choices: [StoryChoice, StoryChoice, StoryChoice];
  illustrationType: 'classroom' | 'recess' | 'art_supplies' | 'court_circle' | 'team_play' | 'lunchbox' | 'conversation' | 'friendship';
}

export interface InteractiveStory {
  id: string;
  title: string;
  subtitle: string;
  category: 'Na Escola' | 'Português' | 'Convivência' | 'Cotidiano';
  categoryColor: string;
  durationMinutes: number;
  scenes: StoryScene[];
}

export interface ChildChoiceLog {
  id: string;
  childId?: string;
  storyId: string;
  storyTitle: string;
  sceneTitle: string;
  choiceText: string;
  translationES?: string;
  badgeType: ChoiceBadgeType;
  competencyTag: CompetencyTag;
  xpBonus: number;
  pedagogicalFeedback: string;
  pedagogicalFeedbackES?: string;
  timestamp: string; // ISO string
  childName: string;
}

export interface VocabWord {
  id: string;
  wordPT: string;
  wordES: string;
  category: 'Na Escola' | 'Convivência' | 'Cotidiano' | 'Sentimentos';
  examplePT: string;
  exampleES: string;
}

export interface ChildProfile {
  id?: string;
  avatarId?: string;
  name: string;
  age: number;
  nativeLanguage: 'ES' | 'EN' | 'PT' | 'OUTRO';
  streakDays: number;
  xp: number;
  storiesCompletedCount: number;
  wordsLearnedCount: number;
  completedStoryIds?: string[];
  lastStoryId?: string;
  storyProgress?: {
    storyId: string;
    nextSceneIndex: number;
  };
  practicedWordIds?: string[];
  lastActivityDate?: string;
  adaptationStatus: 'Ótimo' | 'Bom' | 'Em Adaptação';
  competencies: {
    comunicacao: number; // 0-100%
    compreensaoPT: number; // 0-100%
    convivencia: number; // 0-100%
  };
}
