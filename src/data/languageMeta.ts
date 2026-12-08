import type { LanguageId } from '../types/game';

export interface LanguageMeta {
  id: LanguageId;
  label: string;
  docsLabel: string;
  docsUrl: string;
}

export const LANGUAGE_LIST: LanguageMeta[] = [
  {
    id: 'python',
    label: 'Python',
    docsLabel: 'Python Docs',
    docsUrl: 'https://docs.python.org/3/',
  },
  {
    id: 'c',
    label: 'C',
    docsLabel: 'C Reference',
    docsUrl: 'https://en.cppreference.com/w/c',
  },
  {
    id: 'cpp',
    label: 'C++',
    docsLabel: 'C++ Reference',
    docsUrl: 'https://en.cppreference.com/w/cpp',
  },
  {
    id: 'java',
    label: 'Java',
    docsLabel: 'Java API Docs',
    docsUrl: 'https://docs.oracle.com/en/java/javase/21/docs/api/',
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    docsLabel: 'MDN JS Docs',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  },
  {
    id: 'htmlcss',
    label: 'HTML / CSS',
    docsLabel: 'MDN Web Docs',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
  },
];

export const LANGUAGE_META_MAP: Record<LanguageId, LanguageMeta> = LANGUAGE_LIST.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<LanguageId, LanguageMeta>,
);
