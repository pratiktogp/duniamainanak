/**
 * Token tema visual TumbuhCerdas untuk digunakan oleh komponen JS
 * agar selalu konsisten dengan variabel di src/styles/tokens.css.
 */

export const THEME_COLORS = Object.freeze({
  heroYellow: '#ffcf3f',
  accentBlue: '#1d46c2',
  navy: '#14213d',
  catalogBg: '#f1f4fa',
  cardSurface: '#ffffff',
  ageBadge0: '#e2f3ea',
  ageBadge1: '#fff3cc',
  ageBadge3: '#e4ebff',
});

/**
 * Pemetaan gaya badge usia pastel berdasarkan kode/slug kelompok usia.
 */
export const AGE_BADGE_THEMES = Object.freeze({
  '0+': {
    bg: '#e2f3ea',
    text: '#14213d',
    border: '#bfe3d0',
    tierClass: 'age-badge--0',
  },
  '1+': {
    bg: '#fff3cc',
    text: '#14213d',
    border: '#f0da8d',
    tierClass: 'age-badge--1',
  },
  '3+': {
    bg: '#e4ebff',
    text: '#14213d',
    border: '#c2d2ff',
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
    bg: '#e4ebff',
    text: '#14213d',
    border: '#c2d2ff',
    tierClass: 'age-badge--3',
  };
}
