import React, { useState } from 'react';
import { useCV } from '../context/CVContext';
import PersonalInfoForm from './form/PersonalInfoForm';
import SummaryForm from './form/SummaryForm';
import SkillsForm from './form/SkillsForm';
import EducationForm from './form/EducationForm';
import ExperienceForm from './form/ExperienceForm';
import LinksForm from './form/LinksForm';
import ProjectsForm from './form/ProjectsForm';
import CertificationsForm from './form/CertificationsForm';
import LanguagesForm from './form/LanguagesForm';
import AwardsForm from './form/AwardsForm';
import { Wand2, FileDown, Copy, RefreshCcw } from 'lucide-react';
import { generatePDF } from '../utils/pdfUtils';
import toast from 'react-hot-toast';

const CVForm: React.FC = () => {
  const { loadExampleData, resetData } = useCV();
  const [activeTab, setActiveTab] = useState('basic');
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const handleGeneratePDF = async () => {
    setIsGeneratingPDF(true);
    try {
      await generatePDF();
    } catch (error) {
      toast.error('Failed to generate PDF');
      console.error(error);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleCopyAsText = () => {
    const element = document.getElementById('cv-preview');
    if (element) {
      const text = element.innerText;
      navigator.clipboard.writeText(text);
      toast.success('CV copied to clipboard!');
    }
  };

  const tabs = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'optional', label: 'Additional' },
  ];

  return (
    <div className="space-y-6 pb-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-serif font-bold" style={{ color: 'var(--primary)' }}>
            CV Editor
          </h2>
          <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
            Fill in your information
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={loadExampleData}
            className="btn btn-sm btn-outline flex items-center gap-2"
          >
            <Wand2 size={16} /> Example
          </button>
          <button
            onClick={resetData}
            className="btn btn-sm btn-ghost flex items-center gap-2"
          >
            <RefreshCcw size={16} /> Reset
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="divider-gold"></div>

      {/* Tabs */}
      <div style={{ borderBottom: '2px solid var(--border)' }}>
        <nav className="flex gap-0 -mb-px overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="whitespace-nowrap py-3 px-4 font-medium text-sm transition-all relative"
              style={{
                color: activeTab === tab.id ? 'var(--accent)' : 'var(--muted-foreground)',
                borderBottom: activeTab === tab.id ? '3px solid var(--accent)' : 'none',
              }}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {activeTab === 'basic' && (
          <div className="space-y-6 animate-fadeIn">
            <PersonalInfoForm />
            <div className="divider"></div>
            <SummaryForm />
            <div className="divider"></div>
            <SkillsForm />
            <div className="divider"></div>
            <LinksForm />
          </div>
        )}

        {activeTab === 'education' && (
          <div className="animate-fadeIn">
            <EducationForm />
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="animate-fadeIn">
            <ExperienceForm />
          </div>
        )}

        {activeTab === 'optional' && (
          <div className="space-y-6 animate-fadeIn">
            <ProjectsForm />
            <div className="divider"></div>
            <CertificationsForm />
            <div className="divider"></div>
            <LanguagesForm />
            <div className="divider"></div>
            <AwardsForm />
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4 mt-8 print:hidden" style={{ borderTop: '1px solid var(--border)' }}>
        <button
          onClick={handleGeneratePDF}
          disabled={isGeneratingPDF}
          className="flex-1 btn btn-primary flex justify-center items-center gap-2"
        >
          <FileDown size={18} />
          {isGeneratingPDF ? 'Generating...' : 'Download PDF'}
        </button>
        <button
          onClick={handleCopyAsText}
          className="flex-1 btn btn-outline flex justify-center items-center gap-2"
        >
          <Copy size={18} /> Copy as Text
        </button>
      </div>
    </div>
  );
};

export default CVForm;
