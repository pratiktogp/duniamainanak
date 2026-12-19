/**
 * Token tema visual Dunia Main Anak untuk digunakan oleh komponen JS
 * agar selalu konsisten dengan variabel di src/styles/tokens.css.
 */

export const THEME_COLORS = Object.freeze({
  canvas: '#FAF8F5',
  surface: '#FFFFFF',
  surfaceSoft: '#F3EFE9',
  border: '#E7E1D8',
  ink: '#1F2421',
  inkMuted: '#5F6660',
  accent: '#C96A4B',
  accentHover: '#B2583B',
  sage: '#4F7A65',
  ageBadge0Bg: '#F3EDE2',
  ageBadge0Text: '#6D5432',
  ageBadge1Bg: '#E8F2EC',
  ageBadge1Text: '#2E5A43',
  ageBadge3Bg: '#F8EAE5',
  ageBadge3Text: '#8E4128',
});

/**
 * Pemetaan gaya badge usia lembut berdasarkan kode/slug kelompok usia.
 */
export const AGE_BADGE_THEMES = Object.freeze({
  '0+': {
    bg: '#F3EDE2',
    text: '#6D5432',
    border: 'transparent',
    tierClass: 'age-badge--0',
  },
  '1+': {
    bg: '#E8F2EC',
    text: '#2E5A43',
    border: 'transparent',
    tierClass: 'age-badge--1',
  },
  '3+': {
    bg: '#F8EAE5',
    text: '#8E4128',
    border: 'transparent',
    tierClass: 'age-badge--3',
  },
});

export function getAgeBadgeTheme(codeOrSlug = '') {
  const normalized = String(codeOrSlug).trim().toLowerCase();
  if (normalized === '0+' || normalized === '0-plus' || normalized.startsWith('0')) {
    return AGE_BADGE_THEMES['0+'];
  }
  if (normalized === '1+' || normalized === '1-plus' || normalized.startsWith('1')) {
    return AGE_BADGE_THEMES['1+'];
  }
  if (normalized === '3+' || normalized === '3-plus' || normalized.startsWith('3')) {
    return AGE_BADGE_THEMES['3+'];
  }
  return {
    bg: '#F3EFE9',
    text: '#5F6660',
    border: 'transparent',
    tierClass: 'age-badge--3',
  };
}
