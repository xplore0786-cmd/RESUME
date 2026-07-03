import { Resume } from '../../types';
import { Briefcase, GraduationCap, Wrench, Mail, Phone, MapPin, Link } from 'lucide-react';

export default function SuperbTemplate({ resume }: { resume: Resume }) {
  const { personalInfo, summary, experience, education, skills, theme } = resume;

  return (
    <div className={`flex flex-col min-h-[11in] ${theme.font} text-[#111827] bg-white`}>
      {/* Header */}
      <div className="bg-[#1f2937] text-white p-10 pb-8">
        <h1 className="text-4xl font-bold mb-2">{personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-lg text-gray-300">{personalInfo.title || 'Professional Title'}</p>
        {summary && <p className="mt-4 text-sm text-gray-400 leading-relaxed">{summary}</p>}
      </div>

      {/* Contact Bar */}
      <div className="flex flex-wrap justify-center gap-6 px-10 py-3 text-xs text-white" style={{ backgroundColor: theme.color }}>
        {personalInfo.email && <div className="flex items-center gap-2"><Mail className="h-3 w-3" /><span>{personalInfo.email}</span></div>}
        {personalInfo.phone && <div className="flex items-center gap-2"><Phone className="h-3 w-3" /><span>{personalInfo.phone}</span></div>}
        {personalInfo.address && <div className="flex items-center gap-2"><MapPin className="h-3 w-3" /><span>{personalInfo.address}</span></div>}
        {personalInfo.linkedin && <div className="flex items-center gap-2"><Link className="h-3 w-3" /><span>{personalInfo.linkedin}</span></div>}
      </div>

      <div className="p-10 space-y-8">
        {education.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full border-2 flex items-center justify-center" style={{ borderColor: theme.color, color: theme.color }}>
                <GraduationCap className="h-4 w-4" />
              </div>
              <h2 className="text-lg font-bold" style={{ color: theme.color }}>Education</h2>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>
            <div className="space-y-4 pl-11">
              {education.map(edu => (
                <div key={edu.id}>
                  <h3 className="text-sm font-bold text-[#111827]">{edu.institution}</h3>
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm">{edu.degree} {edu.field && `in ${edu.field}`}</span>
                    <span className="text-xs" style={{ color: theme.color }}>{edu.startDate} - {edu.endDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {experience.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full border-2 flex items-center justify-center" style={{ borderColor: theme.color, color: theme.color }}>
                <Briefcase className="h-4 w-4" />
              </div>
              <h2 className="text-lg font-bold" style={{ color: theme.color }}>Experience</h2>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>
            <div className="space-y-6 pl-11">
              {experience.map(exp => (
                <div key={exp.id}>
                  <h3 className="text-sm font-bold text-[#111827]">{exp.company}</h3>
                  <div className="text-xs text-[#6b7280] italic mb-1">{exp.location}</div>
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-sm">{exp.position}</span>
                    <span className="text-xs font-semibold" style={{ color: theme.color }}>{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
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
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full border-2 flex items-center justify-center" style={{ borderColor: theme.color, color: theme.color }}>
                <Wrench className="h-4 w-4" />
              </div>
              <h2 className="text-lg font-bold" style={{ color: theme.color }}>Skills</h2>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>
            <div className="pl-11 space-y-4">
              {skills.map(cat => (
                <div key={cat.id}>
                  <h3 className="text-xs font-bold text-[#111827] mb-2">{cat.name}</h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, i) => (
                      <span key={i} className="px-3 py-1 text-xs font-medium border rounded-md" style={{ borderColor: theme.color, color: theme.color }}>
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
    </div>
  );
}
