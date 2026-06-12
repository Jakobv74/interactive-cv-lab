import { ModelTheme } from '../types';

export const modelThemes: ModelTheme[] = [
  {
    model: 'chatgpt',
    accentName: 'green-teal',
    accentClass: 'theme-chatgpt',
    panelClass: 'panel-chatgpt',
    shortLabel: 'Analytical',
  },
  {
    model: 'claude',
    accentName: 'terracotta-amber',
    accentClass: 'theme-claude',
    panelClass: 'panel-claude',
    shortLabel: 'Contextual',
  },
  {
    model: 'gemini',
    accentName: 'blue-violet',
    accentClass: 'theme-gemini',
    panelClass: 'panel-gemini',
    shortLabel: 'Technical',
  },
  {
    model: 'perplexity',
    accentName: 'aqua-cyan',
    accentClass: 'theme-perplexity',
    panelClass: 'panel-perplexity',
    shortLabel: 'Evidence',
  },
];

export const getModelTheme = (model: ModelTheme['model']) =>
  modelThemes.find((theme) => theme.model === model) ?? modelThemes[0];
