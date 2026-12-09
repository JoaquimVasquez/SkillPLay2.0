import { ChildProfile } from '../types';
import { INITIAL_CHILD_PROFILE, STORIES } from '../data/mockData';

export const PROFILE_STORAGE_KEY = 'skillplay_child_profile_v2';

export const hasSavedProfile = () => {
  try {
    return Boolean(localStorage.getItem(PROFILE_STORAGE_KEY));
  } catch {
    return false;
  }
};

const createProfileId = () =>
  typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `child-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

const normalizeProfile = (candidate: Partial<ChildProfile>): ChildProfile => ({
  ...INITIAL_CHILD_PROFILE,
  ...candidate,
  id: candidate.id || createProfileId(),
  completedStoryIds: candidate.completedStoryIds || [],
  practicedWordIds: candidate.practicedWordIds || [],
  lastStoryId: candidate.lastStoryId || STORIES[0].id,
  competencies: {
    ...INITIAL_CHILD_PROFILE.competencies,
    ...candidate.competencies,
  },
});

export const loadProfile = (): ChildProfile => {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    return raw ? normalizeProfile(JSON.parse(raw)) : normalizeProfile(INITIAL_CHILD_PROFILE);
  } catch {
    return normalizeProfile(INITIAL_CHILD_PROFILE);
  }
};

export const saveProfile = (profile: ChildProfile) => {
  localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(normalizeProfile(profile)));
};

export const clearProfile = () => {
  localStorage.removeItem(PROFILE_STORAGE_KEY);
  localStorage.removeItem('skillplay_bookmarked_words');
};
