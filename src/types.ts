export type TemplatePreset = 'landing' | 'portfolio' | 'blog' | 'starter';

export interface TemplateConfig {
  title: string;
  subtitle: string;
  preset: TemplatePreset;
  primaryColor: string;
  theme: 'light' | 'dark' | 'auto';
  showHero: boolean;
  showFeatures: boolean;
  showFooter: boolean;
  ctaText: string;
}
