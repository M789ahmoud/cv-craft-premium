import React from 'react';
import CVForm from './CVForm';
import CVPreview from './preview/CVPreview';
import { CVProvider } from '../context/CVContext';
import { Toaster } from 'react-hot-toast';

const CVCreator: React.FC = () => {
  return (
    <CVProvider>
      <div className="min-h-screen" style={{ backgroundColor: 'var(--background)' }}>
        {/* Header */}
        <div style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--primary)' }}>
                <span className="text-white font-serif font-bold text-lg">C</span>
              </div>
              <div>
                <h1 className="text-2xl font-serif font-bold" style={{ color: 'var(--primary)' }}>CV Craft</h1>
                <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Premium CV Builder</p>
              </div>
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium" style={{ color: 'var(--accent)' }}>Editorial Design</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Panel - Form */}
            <div 
              className="card shadow-premium-md overflow-y-auto lg:sticky lg:top-8 animate-fadeInUp" 
              style={{ maxHeight: 'calc(100vh - 10rem)' }}
            >
              <CVForm />
            </div>

            {/* Right Panel - Preview */}
            <div 
              className="lg:sticky lg:top-8 animate-slideInRight" 
              style={{ maxHeight: 'calc(100vh - 10rem)', overflowY: 'auto' }}
            >
              <CVPreview />
            </div>
          </div>
        </div>

        <Toaster />
      </div>
    </CVProvider>
  );
};

export default CVCreator;
