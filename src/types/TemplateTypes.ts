export type TemplateType = 'modern' | 'classic' | 'creative';

export interface Template {
  id: TemplateType;
  name: string;
  description: string;
  colors: {
    primary: string;
    accent: string;
    background: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  spacing: 'compact' | 'comfortable' | 'spacious';
}

export const TEMPLATES: Record<TemplateType, Template> = {
  modern: {
    id: 'modern',
    name: 'Modern',
    description: 'Contemporary design with Navy and Gold',
    colors: {
      primary: '#1a2e4a',
      accent: '#d4a574',
      background: '#faf8f3',
    },
    fonts: {
      heading: 'Playfair Display',
      body: 'Inter',
    },
    spacing: 'comfortable',
  },
  classic: {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional and professional design',
    colors: {
      primary: '#1f2937',
      accent: '#3b82f6',
      background: '#ffffff',
    },
    fonts: {
      heading: 'Georgia',
      body: 'Segoe UI',
    },
    spacing: 'compact',
  },
  creative: {
    id: 'creative',
    name: 'Creative',
    description: 'Bold and artistic design',
    colors: {
      primary: '#7c3aed',
      accent: '#ec4899',
      background: '#f9f5ff',
    },
    fonts: {
      heading: 'Playfair Display',
      body: 'Inter',
    },
    spacing: 'spacious',
  },
};
