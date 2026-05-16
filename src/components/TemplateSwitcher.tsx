import React from 'react';
import { TEMPLATES, TemplateType } from '../types/TemplateTypes';
import { Palette } from 'lucide-react';

interface TemplateSwitcherProps {
  currentTemplate: TemplateType;
  onTemplateChange: (template: TemplateType) => void;
}

const TemplateSwitcher: React.FC<TemplateSwitcherProps> = ({
  currentTemplate,
  onTemplateChange,
}) => {
  return (
    <div className="card shadow-premium-md" style={{ marginBottom: '1.5rem' }}>
      <div className="flex items-center gap-2 mb-4">
        <Palette size={20} style={{ color: 'var(--accent)' }} />
        <h3 className="font-serif font-bold" style={{ color: 'var(--primary)' }}>
          CV Template
        </h3>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {Object.values(TEMPLATES).map((template) => (
          <button
            key={template.id}
            onClick={() => onTemplateChange(template.id)}
            className="p-3 rounded-lg transition-all text-center"
            style={{
              backgroundColor:
                currentTemplate === template.id
                  ? 'rgba(212, 165, 116, 0.1)'
                  : 'var(--input)',
              border:
                currentTemplate === template.id
                  ? '2px solid var(--accent)'
                  : '1px solid var(--border)',
              color: 'var(--foreground)',
            }}
          >
            <div className="text-sm font-medium">{template.name}</div>
            <div className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>
              {template.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TemplateSwitcher;
