import { Resume } from '../types';
import ArtisticTemplate from './templates/ArtisticTemplate';
import SoothingTemplate from './templates/SoothingTemplate';
import MaverickTemplate from './templates/MaverickTemplate';
import SuperbTemplate from './templates/SuperbTemplate';
import TrailblazerTemplate from './templates/TrailblazerTemplate';
import ClassicTemplate from './templates/ClassicTemplate';
import ElegantTemplate from './templates/ElegantTemplate';
import BoldTemplate from './templates/BoldTemplate';
import CorporateTemplate from './templates/CorporateTemplate';

export default function Preview({ resume }: { resume: Resume }) {
  const { personalInfo, summary, experience, education, skills, theme } = resume;

  if (theme.template === 'artistic') return <ArtisticTemplate resume={resume} />;
  if (theme.template === 'soothing') return <SoothingTemplate resume={resume} />;
  if (theme.template === 'maverick') return <MaverickTemplate resume={resume} />;
  if (theme.template === 'superb') return <SuperbTemplate resume={resume} />;
  if (theme.template === 'trailblazer') return <TrailblazerTemplate resume={resume} />;
  if (theme.template === 'classic') return <ClassicTemplate resume={resume} />;
  if (theme.template === 'elegant') return <ElegantTemplate resume={resume} />;
  if (theme.template === 'bold') return <BoldTemplate resume={resume} />;
  if (theme.template === 'corporate') return <CorporateTemplate resume={resume} />;

  if (theme.template === 'minimal') {
    return (
      <div className={`p-10 ${theme.font} text-[#111827]`}>
        <header className="border-b-2 pb-4 mb-6" style={{ borderColor: theme.color }}>
          <h1 className="text-4xl font-light tracking-tight">{personalInfo.fullName || 'Your Name'}</h1>
          <p className="text-lg mt-1" style={{ color: theme.color }}>{personalInfo.title || 'Professional Title'}</p>
          <div className="flex flex-wrap gap-4 mt-3 text-sm text-[#4b5563]">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.address && <span>{personalInfo.address}</span>}
          </div>
        </header>

        {summary && (
          <section className="mb-6">
            <p className="text-sm leading-relaxed text-[#374151]">{summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: theme.color }}>Experience</h2>
            <div className="space-y-4">
              {experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-base font-semibold">{exp.position}</h3>
                    <span className="text-xs text-[#6b7280]">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  <div className="text-sm font-medium text-[#374151] mb-2">{exp.company} {exp.location && `| ${exp.location}`}</div>
                  <ul className="list-disc list-outside ml-4 text-sm text-[#4b5563] space-y-1">
                    {exp.responsibilities.filter(r => r.trim() !== '').map((resp, i) => (
                      <li key={i}>{resp}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}
        
        {education.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: theme.color }}>Education</h2>
            <div className="space-y-4">
              {education.map(edu => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-base font-semibold">{edu.degree} {edu.field && `in ${edu.field}`}</h3>
                    <span className="text-xs text-[#6b7280]">{edu.startDate} - {edu.endDate}</span>
                  </div>
                  <div className="text-sm text-[#374151]">{edu.institution}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: theme.color }}>Skills</h2>
            <div className="space-y-2">
              {skills.map(cat => (
                <div key={cat.id} className="text-sm">
                  <span className="font-semibold text-[#1f2937] mr-2">{cat.name}:</span>
                  <span className="text-[#4b5563]">{cat.skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  if (theme.template === 'executive') {
    return (
      <div className={`flex min-h-[11in] ${theme.font} text-[#111827]`}>
        {/* Left Column */}
        <div className="w-1/3 p-8" style={{ backgroundColor: theme.color, color: '#ffffff' }}>
          <h1 className="text-3xl font-bold leading-tight mb-2">{personalInfo.fullName || 'Your Name'}</h1>
          <p className="text-sm opacity-90 mb-8">{personalInfo.title || 'Professional Title'}</p>

          <div className="space-y-4 text-sm opacity-90 mb-8">
            {personalInfo.email && <div>{personalInfo.email}</div>}
            {personalInfo.phone && <div>{personalInfo.phone}</div>}
            {personalInfo.address && <div>{personalInfo.address}</div>}
            {personalInfo.linkedin && <div>{personalInfo.linkedin}</div>}
          </div>

          {skills.length > 0 && (
            <div className="mt-8">
              <h2 className="text-sm font-bold uppercase tracking-wider mb-4 border-b border-[rgba(255,255,255,0.2)] pb-2">Skills</h2>
              <div className="space-y-4">
                {skills.map(cat => (
                  <div key={cat.id}>
                    <div className="text-xs font-semibold uppercase opacity-80 mb-1">{cat.name}</div>
                    <div className="text-sm opacity-90">{cat.skills.join(', ')}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        {/* Right Column */}
        <div className="w-2/3 p-8 bg-[#ffffff]">
          {summary && (
            <section className="mb-8">
              <h2 className="text-lg font-bold border-b-2 pb-2 mb-4" style={{ borderColor: theme.color, color: theme.color }}>Profile</h2>
              <p className="text-sm leading-relaxed text-[#374151]">{summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section className="mb-8">
              <h2 className="text-lg font-bold border-b-2 pb-2 mb-4" style={{ borderColor: theme.color, color: theme.color }}>Professional Experience</h2>
              <div className="space-y-6">
                {experience.map(exp => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="text-base font-bold text-[#111827]">{exp.position}</h3>
                      <span className="text-xs font-semibold" style={{ color: theme.color }}>{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                    </div>
                    <div className="text-sm font-medium text-[#374151] mb-2">{exp.company} {exp.location && `• ${exp.location}`}</div>
                    <ul className="list-disc list-outside ml-4 text-sm text-[#4b5563] space-y-1">
                      {exp.responsibilities.filter(r => r.trim() !== '').map((resp, i) => (
                        <li key={i}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {education.length > 0 && (
            <section className="mb-8">
              <h2 className="text-lg font-bold border-b-2 pb-2 mb-4" style={{ borderColor: theme.color, color: theme.color }}>Education</h2>
              <div className="space-y-4">
                {education.map(edu => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="text-base font-bold text-[#111827]">{edu.degree} {edu.field && `in ${edu.field}`}</h3>
                      <span className="text-xs font-semibold" style={{ color: theme.color }}>{edu.startDate} - {edu.endDate}</span>
                    </div>
                    <div className="text-sm text-[#374151]">{edu.institution}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  }

  // Default Modern Template
  return (
    <div className={`p-10 ${theme.font} text-[#111827]`}>
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2" style={{ color: theme.color }}>{personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-lg font-medium text-[#4b5563] mb-4">{personalInfo.title || 'Professional Title'}</p>
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-sm text-[#6b7280]">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.address && <span>• {personalInfo.address}</span>}
          {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
        </div>
      </header>

      {summary && (
        <section className="mb-8">
          <h2 className="text-lg font-bold mb-3 uppercase tracking-wider" style={{ color: theme.color }}>Professional Summary</h2>
          <p className="text-sm leading-relaxed text-[#374151]">{summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold mb-4 uppercase tracking-wider" style={{ color: theme.color }}>Experience</h2>
          <div className="space-y-6">
            {experience.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-base font-bold text-[#111827]">{exp.position} <span className="font-normal text-[#6b7280]">at {exp.company}</span></h3>
                  <span className="text-sm text-[#6b7280]">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <ul className="list-disc list-outside ml-4 text-sm text-[#4b5563] space-y-1 mt-2">
                  {exp.responsibilities.filter(r => r.trim() !== '').map((resp, i) => (
                    <li key={i}>{resp}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold mb-4 uppercase tracking-wider" style={{ color: theme.color }}>Education</h2>
          <div className="space-y-4">
            {education.map(edu => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-base font-bold text-[#111827]">{edu.degree} {edu.field && `in ${edu.field}`}</h3>
                  <span className="text-sm text-[#6b7280]">{edu.startDate} - {edu.endDate}</span>
                </div>
                <div className="text-sm text-[#4b5563]">{edu.institution}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold mb-4 uppercase tracking-wider" style={{ color: theme.color }}>Skills</h2>
          <div className="grid grid-cols-2 gap-4">
            {skills.map(cat => (
              <div key={cat.id} className="text-sm">
                <span className="font-bold text-[#111827] block mb-1">{cat.name}</span>
                <span className="text-[#4b5563] leading-relaxed">{cat.skills.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
