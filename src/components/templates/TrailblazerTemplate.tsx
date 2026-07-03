import { Resume } from '../../types';
import { User, MapPin, Mail, Phone, Link, Globe } from 'lucide-react';

export default function TrailblazerTemplate({ resume }: { resume: Resume }) {
  const { personalInfo, summary, experience, education, skills, theme } = resume;

  return (
    <div className={`p-10 ${theme.font} text-[#111827] bg-white min-h-[11in]`}>
      {/* Header */}
      <header className="flex justify-between items-start mb-6">
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-2">{personalInfo.fullName || 'Your Name'}</h1>
          <span className="text-sm font-semibold px-3 py-1 text-white rounded-md inline-block mb-4" style={{ backgroundColor: theme.color }}>
            {personalInfo.title || 'Professional Title'}
          </span>
        </div>
        
        <div className="flex gap-6 items-start">
          <div className="text-xs text-[#4b5563] text-right space-y-1">
            {personalInfo.phone && <div className="flex justify-end gap-2 items-center"><span>{personalInfo.phone}</span><Phone className="h-3 w-3" style={{ color: theme.color }} /></div>}
            {personalInfo.email && <div className="flex justify-end gap-2 items-center"><span>{personalInfo.email}</span><Mail className="h-3 w-3" style={{ color: theme.color }} /></div>}
            {personalInfo.linkedin && <div className="flex justify-end gap-2 items-center"><span>{personalInfo.linkedin}</span><Link className="h-3 w-3" style={{ color: theme.color }} /></div>}
            {personalInfo.address && <div className="flex justify-end gap-2 items-center"><span>{personalInfo.address}</span><MapPin className="h-3 w-3" style={{ color: theme.color }} /></div>}
          </div>
          
          <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border-2" style={{ borderColor: theme.color }}>
            <User className="h-10 w-10 text-gray-400" />
          </div>
        </div>
      </header>

      {summary && (
        <section className="mb-6">
          <div className="p-4 rounded-md text-white" style={{ backgroundColor: theme.color }}>
            <h2 className="text-sm font-bold flex items-center gap-2 mb-2">
              <User className="h-4 w-4" /> Professional Summary
            </h2>
            <p className="text-xs leading-relaxed">{summary}</p>
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold border-b-2 pb-1 mb-3" style={{ color: theme.color, borderColor: theme.color }}>
            Education
          </h2>
          <div className="space-y-4">
            {education.map(edu => (
              <div key={edu.id}>
                <h3 className="text-sm font-bold text-[#111827]">{edu.institution}</h3>
                <div className="flex justify-between items-baseline">
                  <span className="text-sm">{edu.degree} {edu.field && `in ${edu.field}`}</span>
                  <span className="text-[10px] px-2 py-0.5 text-white rounded-full font-bold" style={{ backgroundColor: theme.color }}>
                    {edu.startDate} - {edu.endDate}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold border-b-2 pb-1 mb-3" style={{ color: theme.color, borderColor: theme.color }}>
            Experience
          </h2>
          <div className="space-y-5">
            {experience.map(exp => (
              <div key={exp.id}>
                <h3 className="text-sm font-bold text-[#111827]">{exp.company}</h3>
                <div className="text-xs text-[#6b7280] italic mb-1">{exp.location}</div>
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-sm">{exp.position}</span>
                  <span className="text-[10px] px-2 py-0.5 text-white rounded-full font-bold" style={{ backgroundColor: theme.color }}>
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <ul className="list-disc list-outside ml-4 text-xs text-[#4b5563] space-y-1">
                  {exp.responsibilities.filter(r => r.trim() !== '').map((resp, i) => (
                    <li key={i}>{resp}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold border-b-2 pb-1 mb-3" style={{ color: theme.color, borderColor: theme.color }}>
            Skills
          </h2>
          <div className="space-y-3">
            {skills.map(cat => (
              <div key={cat.id}>
                <h3 className="text-xs font-bold text-[#111827] mb-2">{cat.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, i) => (
                    <span key={i} className="px-2 py-1 text-xs font-medium border rounded-md" style={{ borderColor: theme.color, color: theme.color }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
