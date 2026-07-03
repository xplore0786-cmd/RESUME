import { Resume } from '../../types';
import { Briefcase, GraduationCap, User, Wrench, Award, MapPin, Mail, Phone, Globe, Link } from 'lucide-react';

export default function ArtisticTemplate({ resume }: { resume: Resume }) {
  const { personalInfo, summary, experience, education, skills, theme } = resume;

  return (
    <div className={`p-10 ${theme.font} text-[#111827] bg-white`}>
      <header className="flex justify-between items-end mb-4 border-b-2 border-[#111827] pb-4">
        <div>
          <h1 className="text-4xl font-bold mb-1">{personalInfo.fullName || 'Your Name'}</h1>
          <p className="text-lg text-[#4b5563]">{personalInfo.title || 'Professional Title'}</p>
        </div>
        <div className="text-xs text-[#4b5563] text-right space-y-1">
          {personalInfo.email && <div className="flex items-center justify-end gap-2"><span>{personalInfo.email}</span><Mail className="h-3 w-3" /></div>}
          {personalInfo.phone && <div className="flex items-center justify-end gap-2"><span>{personalInfo.phone}</span><Phone className="h-3 w-3" /></div>}
          {personalInfo.address && <div className="flex items-center justify-end gap-2"><span>{personalInfo.address}</span><MapPin className="h-3 w-3" /></div>}
          {personalInfo.linkedin && <div className="flex items-center justify-end gap-2"><span>{personalInfo.linkedin}</span><Link className="h-3 w-3" /></div>}
          {personalInfo.github && <div className="flex items-center justify-end gap-2"><span>{personalInfo.github}</span><Link className="h-3 w-3" /></div>}
          {personalInfo.portfolio && <div className="flex items-center justify-end gap-2"><span>{personalInfo.portfolio}</span><Globe className="h-3 w-3" /></div>}
        </div>
      </header>

      {summary && (
        <section className="mb-6">
          <h2 className="text-lg font-bold flex items-center gap-2 mb-2" style={{ color: theme.color }}>
            <User className="h-5 w-5" /> Summary
          </h2>
          <p className="text-sm leading-relaxed text-[#374151] ml-7">{summary}</p>
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold flex items-center gap-2 mb-3" style={{ color: theme.color }}>
            <GraduationCap className="h-5 w-5" /> Education
          </h2>
          <div className="space-y-4 ml-7">
            {education.map(edu => (
              <div key={edu.id}>
                <h3 className="text-sm font-bold text-[#111827]">{edu.institution}</h3>
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-sm font-semibold">{edu.degree} {edu.field && `in ${edu.field}`}</span>
                  <span className="text-xs text-[#6b7280] italic">{edu.startDate} - {edu.endDate}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold flex items-center gap-2 mb-3" style={{ color: theme.color }}>
            <Briefcase className="h-5 w-5" /> Experience
          </h2>
          <div className="space-y-5 ml-7">
            {experience.map(exp => (
              <div key={exp.id}>
                <h3 className="text-sm font-bold text-[#111827]">{exp.company}</h3>
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-sm font-semibold">{exp.position}</span>
                  <div className="text-right">
                    <span className="text-xs text-[#6b7280] block italic">{exp.location}</span>
                    <span className="text-xs text-[#6b7280] block italic">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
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
          <h2 className="text-lg font-bold flex items-center gap-2 mb-3" style={{ color: theme.color }}>
            <Wrench className="h-5 w-5" /> Skills
          </h2>
          <div className="ml-7 space-y-3">
            {skills.map(cat => (
              <div key={cat.id}>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, i) => (
                    <span key={i} className="px-2 py-1 text-xs font-medium border border-gray-300 rounded-md text-gray-700 bg-gray-50">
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
