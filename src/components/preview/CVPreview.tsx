import React from 'react';
import { useCV } from '../../context/CVContext';
import { Mail, Phone, MapPin, Globe, Briefcase, Award, BookOpen, Code, Globe2, Zap } from 'lucide-react';

const CVPreview: React.FC = () => {
  const { cvData } = useCV();
  const { 
    personalInfo, 
    summary, 
    skills, 
    education, 
    experience, 
    links,
    projects,
    certifications,
    languages,
    awards
  } = cvData;

  return (
    <div 
      id="cv-preview"
      className="card shadow-premium-lg max-w-2xl mx-auto print:shadow-none print:p-0 print:min-h-0"
      style={{
        backgroundColor: 'var(--card)',
        minHeight: '297mm',
        padding: '2rem',
      }}
    >
      {/* Header / Personal Info */}
      <div style={{ borderBottom: '2px solid var(--accent)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
        <h1 
          className="font-serif font-bold mb-1" 
          style={{ fontSize: '2.5rem', color: 'var(--primary)' }}
        >
          {personalInfo.fullName || 'Your Name'}
        </h1>
        
        <h2 
          className="font-medium mb-4" 
          style={{ fontSize: '1.25rem', color: 'var(--accent)' }}
        >
          {personalInfo.jobTitle || 'Professional Title'}
        </h2>
        
        <div className="flex flex-wrap gap-4 text-sm" style={{ color: 'var(--muted-foreground)' }}>
          {personalInfo.location && (
            <div className="flex items-center gap-2">
              <MapPin size={16} style={{ color: 'var(--accent)' }} />
              {personalInfo.location}
            </div>
          )}
          
          {personalInfo.email && (
            <div className="flex items-center gap-2">
              <Mail size={16} style={{ color: 'var(--accent)' }} />
              {personalInfo.email}
            </div>
          )}
          
          {personalInfo.phone && (
            <div className="flex items-center gap-2">
              <Phone size={16} style={{ color: 'var(--accent)' }} />
              {personalInfo.phone}
            </div>
          )}
        </div>
        
        {/* Links */}
        {links.length > 0 && (
          <div className="flex flex-wrap gap-4 mt-3">
            {links.map((link) => (
              <div key={link.id} className="flex items-center gap-2 text-sm" style={{ color: 'var(--accent)' }}>
                <Globe size={16} />
                <span className="hover:underline cursor-pointer">{link.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Summary */}
      {summary && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 
            className="font-serif font-bold mb-2" 
            style={{ fontSize: '1.125rem', color: 'var(--primary)' }}
          >
            Professional Summary
          </h3>
          <p style={{ color: 'var(--foreground)', lineHeight: '1.6' }}>{summary}</p>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 
            className="font-serif font-bold mb-3 flex items-center gap-2" 
            style={{ fontSize: '1.125rem', color: 'var(--primary)' }}
          >
            <Zap size={18} style={{ color: 'var(--accent)' }} />
            Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span 
                key={index} 
                className="px-3 py-1 rounded-full text-sm font-medium transition-all"
                style={{
                  backgroundColor: 'rgba(212, 165, 116, 0.1)',
                  color: 'var(--accent)',
                  border: '1px solid rgba(212, 165, 116, 0.3)',
                }}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 
            className="font-serif font-bold mb-3 flex items-center gap-2" 
            style={{ fontSize: '1.125rem', color: 'var(--primary)' }}
          >
            <Briefcase size={18} style={{ color: 'var(--accent)' }} />
            Work Experience
          </h3>
          <div className="space-y-4">
            {experience.map((exp, idx) => (
              <div key={exp.id} style={{ paddingBottom: idx !== experience.length - 1 ? '1rem' : '0' }}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h4 className="font-bold" style={{ color: 'var(--primary)' }}>
                      {exp.title || 'Job Title'}
                    </h4>
                    <div className="flex items-center gap-1 text-sm" style={{ color: 'var(--accent)' }}>
                      <Briefcase size={14} />
                      {exp.company || 'Company Name'}
                    </div>
                  </div>
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                    {exp.startDate && (exp.endDate || exp.current) ? (
                      <>
                        {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                      </>
                    ) : (
                      'Date Range'
                    )}
                  </div>
                </div>
                
                {exp.achievements.length > 0 && (
                  <ul className="list-disc list-inside mt-2 space-y-1 text-sm" style={{ color: 'var(--foreground)' }}>
                    {exp.achievements.map((achievement, index) => (
                      achievement.trim() && (
                        <li key={index}>
                          {achievement}
                        </li>
                      )
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 
            className="font-serif font-bold mb-3 flex items-center gap-2" 
            style={{ fontSize: '1.125rem', color: 'var(--primary)' }}
          >
            <BookOpen size={18} style={{ color: 'var(--accent)' }} />
            Education
          </h3>
          <div className="space-y-4">
            {education.map((edu, idx) => (
              <div key={edu.id} style={{ paddingBottom: idx !== education.length - 1 ? '1rem' : '0' }}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h4 className="font-bold" style={{ color: 'var(--primary)' }}>
                      {edu.degree || 'Degree'}
                    </h4>
                    <div className="text-sm" style={{ color: 'var(--accent)' }}>
                      {edu.institution || 'Institution'}
                    </div>
                  </div>
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                    {edu.startYear && edu.endYear ? (
                      <>
                        {edu.startYear} - {edu.endYear}
                      </>
                    ) : (
                      'Year Range'
                    )}
                  </div>
                </div>
                {edu.description && (
                  <p className="text-sm mt-1" style={{ color: 'var(--foreground)' }}>
                    {edu.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 
            className="font-serif font-bold mb-3 flex items-center gap-2" 
            style={{ fontSize: '1.125rem', color: 'var(--primary)' }}
          >
            <Code size={18} style={{ color: 'var(--accent)' }} />
            Projects
          </h3>
          <div className="space-y-4">
            {projects.map((project, idx) => (
              <div key={project.id} style={{ paddingBottom: idx !== projects.length - 1 ? '1rem' : '0' }}>
                <h4 className="font-bold" style={{ color: 'var(--primary)' }}>
                  {project.name || 'Project Name'}
                </h4>
                {project.description && (
                  <p className="text-sm mt-1" style={{ color: 'var(--foreground)' }}>
                    {project.description}
                  </p>
                )}
                {project.url && (
                  <div className="text-sm mt-1 hover:underline cursor-pointer" style={{ color: 'var(--accent)' }}>
                    {project.url}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 
            className="font-serif font-bold mb-3 flex items-center gap-2" 
            style={{ fontSize: '1.125rem', color: 'var(--primary)' }}
          >
            <Award size={18} style={{ color: 'var(--accent)' }} />
            Certifications
          </h3>
          <div className="space-y-2">
            {certifications.map((cert) => (
              <div key={cert.id} className="flex justify-between text-sm">
                <div>
                  <span className="font-medium" style={{ color: 'var(--primary)' }}>
                    {cert.name || 'Certification'}
                  </span>
                  {cert.issuer && (
                    <span style={{ color: 'var(--muted-foreground)' }}> - {cert.issuer}</span>
                  )}
                </div>
                {cert.date && (
                  <div style={{ color: 'var(--muted-foreground)' }}>{cert.date}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 
            className="font-serif font-bold mb-3 flex items-center gap-2" 
            style={{ fontSize: '1.125rem', color: 'var(--primary)' }}
          >
            <Globe2 size={18} style={{ color: 'var(--accent)' }} />
            Languages
          </h3>
          <div className="space-y-1">
            {languages.map((lang) => (
              <div key={lang.id} className="flex justify-between text-sm" style={{ color: 'var(--foreground)' }}>
                <span>{lang.name || 'Language'}</span>
                {lang.proficiency && (
                  <span style={{ color: 'var(--muted-foreground)' }}>{lang.proficiency}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Awards */}
      {awards.length > 0 && (
        <div>
          <h3 
            className="font-serif font-bold mb-3 flex items-center gap-2" 
            style={{ fontSize: '1.125rem', color: 'var(--primary)' }}
          >
            <Award size={18} style={{ color: 'var(--accent)' }} />
            Awards & Honors
          </h3>
          <div className="space-y-3">
            {awards.map((award) => (
              <div key={award.id}>
                <div className="flex justify-between">
                  <span className="font-medium" style={{ color: 'var(--primary)' }}>
                    {award.title || 'Award'}
                  </span>
                  {award.date && (
                    <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                      {award.date}
                    </span>
                  )}
                </div>
                {award.issuer && (
                  <div className="text-sm" style={{ color: 'var(--accent)' }}>
                    {award.issuer}
                  </div>
                )}
                {award.description && (
                  <p className="text-sm mt-1" style={{ color: 'var(--foreground)' }}>
                    {award.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CVPreview;
