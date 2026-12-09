import { ChildChoiceLog, ChildProfile, InteractiveStory } from '../types';

const localDate = () => new Date().toLocaleDateString('en-CA');

const updateStreak = (profile: ChildProfile) => {
  const today = localDate();
  if (profile.lastActivityDate === today) return { streakDays: profile.streakDays, lastActivityDate: today };

  const previous = profile.lastActivityDate ? new Date(`${profile.lastActivityDate}T00:00:00`) : null;
  const current = new Date(`${today}T00:00:00`);
  const dayDifference = previous ? Math.round((current.getTime() - previous.getTime()) / 86_400_000) : 1;
  return {
    streakDays: dayDifference === 1 ? Math.max(1, profile.streakDays + 1) : 1,
    lastActivityDate: today,
  };
};

export const saveStoryCheckpoint = (profile: ChildProfile, storyId: string, nextSceneIndex: number): ChildProfile => ({
  ...profile,
  ...updateStreak(profile),
  lastStoryId: storyId,
  storyProgress: { storyId, nextSceneIndex },
});

export const completeStoryProgress = (
  profile: ChildProfile,
  story: InteractiveStory,
  choices: ChildChoiceLog[],
  practicedWords: string[],
): ChildProfile => {
  const completedIds = profile.completedStoryIds || [];
  const alreadyCompleted = completedIds.includes(story.id);
  const practicedWordIds = profile.practicedWordIds || [];
  const newWordIds = practicedWords
    .map((word) => `${story.id}:${word}`)
    .filter((id) => !practicedWordIds.includes(id));

  if (alreadyCompleted) {
    return {
      ...profile,
      ...updateStreak(profile),
      lastStoryId: story.id,
      storyProgress: undefined,
      practicedWordIds: [...practicedWordIds, ...newWordIds],
      wordsLearnedCount: profile.wordsLearnedCount + newWordIds.length,
    };
  }

  const competencyGains = choices.reduce(
    (gains, choice) => {
      const points = choice.badgeType === 'positive' ? 12 : 6;
      if (choice.competencyTag === 'Comunicação' || choice.competencyTag === 'Vocabulário') gains.comunicacao += points;
      if (choice.competencyTag === 'Socialização' || choice.competencyTag === 'Acolhimento' || choice.competencyTag === 'Convivência') gains.convivencia += points;
      gains.compreensaoPT += Math.max(4, Math.round((choice.choiceText.length > 20 ? 1 : 0) * points));
      return gains;
    },
    { comunicacao: 0, compreensaoPT: 0, convivencia: 0 },
  );

  return {
    ...profile,
    ...updateStreak(profile),
    xp: profile.xp + choices.reduce((total, choice) => total + (choice.xpBonus || 0), 0),
    storiesCompletedCount: profile.storiesCompletedCount + 1,
    wordsLearnedCount: profile.wordsLearnedCount + newWordIds.length,
    completedStoryIds: [...completedIds, story.id],
    practicedWordIds: [...practicedWordIds, ...newWordIds],
    lastStoryId: story.id,
    storyProgress: undefined,
    adaptationStatus: 'Ótimo',
    competencies: {
      comunicacao: Math.min(100, profile.competencies.comunicacao + competencyGains.comunicacao),
      compreensaoPT: Math.min(100, profile.competencies.compreensaoPT + competencyGains.compreensaoPT),
      convivencia: Math.min(100, profile.competencies.convivencia + competencyGains.convivencia),
    },
  };
};
