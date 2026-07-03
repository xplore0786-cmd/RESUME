import { Resume } from '../../types';
import { User, Briefcase, GraduationCap, MapPin, Mail, Phone, Globe, Link } from 'lucide-react';

export default function MaverickTemplate({ resume }: { resume: Resume }) {
  const { personalInfo, summary, experience, education, skills, theme } = resume;

  return (
    <div className={`flex min-h-[11in] ${theme.font} text-[#111827] bg-white`}>
      {/* Left Sidebar */}
      <div className="w-1/3 bg-gray-50 flex flex-col border-r border-gray-200">
        <div className="flex flex-col items-center justify-center p-8">
          <div className="w-32 h-32 rounded-full bg-gray-300 mb-6 flex items-center justify-center border-4 border-white shadow-lg overflow-hidden">
             <User className="h-12 w-12 text-gray-500" />
          </div>
        </div>
        
        <div className="p-6 text-white text-center" style={{ backgroundColor: theme.color }}>
          <h1 className="text-2xl font-bold mb-1">{personalInfo.fullName || 'Your Name'}</h1>
          <p className="text-sm opacity-90">{personalInfo.title || 'Professional Title'}</p>
        </div>

        <div className="p-6 space-y-4 text-xs text-[#4b5563]">
          {personalInfo.phone && <div className="flex items-center gap-2"><Phone className="h-4 w-4" style={{ color: theme.color }} /><span>{personalInfo.phone}</span></div>}
          {personalInfo.email && <div className="flex items-center gap-2"><Mail className="h-4 w-4" style={{ color: theme.color }} /><span>{personalInfo.email}</span></div>}
          {personalInfo.linkedin && <div className="flex items-center gap-2"><Link className="h-4 w-4" style={{ color: theme.color }} /><span>{personalInfo.linkedin}</span></div>}
          {personalInfo.portfolio && <div className="flex items-center gap-2"><Globe className="h-4 w-4" style={{ color: theme.color }} /><span>{personalInfo.portfolio}</span></div>}
          {personalInfo.address && <div className="flex items-center gap-2"><MapPin className="h-4 w-4" style={{ color: theme.color }} /><span>{personalInfo.address}</span></div>}
        </div>

        {skills.length > 0 && (
          <div className="p-6 pt-0">
            <h2 className="text-sm font-bold flex items-center gap-2 mb-4 border-b pb-2" style={{ color: theme.color, borderColor: theme.color }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: theme.color }}></span>
              Skills
            </h2>
            <div className="space-y-4">
              {skills.map(cat => (
                <div key={cat.id}>
                  <h3 className="text-xs font-bold text-[#111827] mb-2">{cat.name}</h3>
                  <div className="flex flex-col gap-1">
                    {cat.skills.map((skill, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#4b5563]">
                        <div className="w-1 h-1 rounded-full bg-gray-400"></div>
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Content */}
      <div className="w-2/3 p-8">
        {summary && (
          <section className="mb-6">
            <div className="p-4 rounded-lg text-white mb-4" style={{ backgroundColor: theme.color }}>
              <h2 className="text-sm font-bold flex items-center gap-2 mb-2">
                <User className="h-4 w-4" /> Professional Summary
              </h2>
              <p className="text-xs leading-relaxed opacity-90">{summary}</p>
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold flex items-center gap-2 border-b-2 pb-2 mb-4" style={{ color: theme.color, borderColor: theme.color }}>
              <GraduationCap className="h-5 w-5" /> Education
            </h2>
            <div className="space-y-4">
              {education.map(edu => (
                <div key={edu.id}>
                  <h3 className="text-sm font-bold text-[#111827]">{edu.institution}</h3>
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs font-semibold">{edu.degree} {edu.field && `in ${edu.field}`}</span>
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
            <h2 className="text-sm font-bold flex items-center gap-2 border-b-2 pb-2 mb-4" style={{ color: theme.color, borderColor: theme.color }}>
              <Briefcase className="h-5 w-5" /> Experience
            </h2>
            <div className="space-y-6">
              {experience.map(exp => (
                <div key={exp.id}>
                  <h3 className="text-sm font-bold text-[#111827]">{exp.company}</h3>
                  <div className="text-xs text-[#6b7280] italic mb-1">{exp.location}</div>
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-xs font-semibold">{exp.position}</span>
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
      </div>
    </div>
  );
}
