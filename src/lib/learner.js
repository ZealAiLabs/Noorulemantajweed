const STORAGE_KEY = 'noor_ul_iman_learner_v1';

const LEARNER_ALIASES = {
  daughter: 'daughter',
  girl: 'daughter',
  son: 'son',
  boy: 'son',
  sister: 'sister',
  mother: 'sister',
  woman: 'sister',
  female: 'sister',
  brother: 'brother',
  father: 'brother',
  man: 'brother',
  male: 'brother'
};

export function detectTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

export function parseInitialUrlContext(content) {
  if (typeof window === 'undefined') {
    return {
      learnerId: null,
      forName: '',
      courseId: '',
      isPreview: false,
      utmSource: ''
    };
  }

  const params = new URLSearchParams(window.location.search);
  const rawFor = (params.get('for') || '').trim();
  const normalizedFor = rawFor.toLowerCase();

  let learnerId = LEARNER_ALIASES[normalizedFor] || null;
  let forName = '';

  // Support either ?for=daughter OR ?for=Amina (personal name from ad/share link)
  if (!learnerId && rawFor) {
    forName = rawFor.slice(0, 40);
  }

  const rawCourse = (params.get('course') || '').trim().toLowerCase();
  const matchedCourse = (content?.courses || []).find(
    (c) => c.id === rawCourse || c.name.toLowerCase() === rawCourse
  );

  return {
    learnerId,
    forName,
    courseId: matchedCourse ? matchedCourse.id : '',
    isPreview: params.get('preview') === '1',
    utmSource: (params.get('utm_source') || params.get('ref') || '').trim().slice(0, 60)
  };
}

export function loadSavedLearnerState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

export function saveLearnerState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage restrictions in private / in-app WebViews
  }
}

export function clearSavedLearnerState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function getLearnerOption(content, learnerId) {
  const options = content?.scenes?.whoIsLearning?.options || [];
  return options.find((opt) => opt.id === learnerId) || null;
}
