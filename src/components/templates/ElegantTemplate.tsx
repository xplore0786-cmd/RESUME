import { Resume } from '../../types';

export default function ElegantTemplate({ resume }: { resume: Resume }) {
  const { personalInfo, summary, experience, education, skills, theme } = resume;

  return (
    <div className={`p-12 ${theme.font} text-[#111827] bg-[#fafafa] min-h-[11in]`}>
      <header className="mb-10 text-right">
        <h1 className="text-5xl font-light mb-2 tracking-tight" style={{ color: theme.color }}>{personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-xl text-[#6b7280] font-light tracking-wide mb-6">{personalInfo.title || 'Professional Title'}</p>
        <div className="flex flex-col items-end text-xs text-[#9ca3af] space-y-1 font-mono">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.address && <span>{personalInfo.address}</span>}
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
        </div>
      </header>

      {summary && (
        <section className="mb-10 flex gap-8">
          <div className="w-1/4 text-right">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-[#9ca3af]">Profile</h2>
          </div>
          <div className="w-3/4">
            <p className="text-sm leading-loose text-[#374151]">{summary}</p>
          </div>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-10 flex gap-8">
          <div className="w-1/4 text-right">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-[#9ca3af]">Experience</h2>
          </div>
          <div className="w-3/4 space-y-8">
            {experience.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-base font-medium" style={{ color: theme.color }}>{exp.position}</h3>
                  <span className="text-xs font-mono text-[#9ca3af]">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <div className="text-sm font-semibold text-[#111827] mb-3">{exp.company} <span className="text-[#9ca3af] font-normal italic">/ {exp.location}</span></div>
                <ul className="list-none text-sm text-[#4b5563] space-y-2">
                  {exp.responsibilities.filter(r => r.trim() !== '').map((resp, i) => (
                    <li key={i} className="pl-4 border-l border-gray-300">{resp}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-10 flex gap-8">
          <div className="w-1/4 text-right">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-[#9ca3af]">Education</h2>
          </div>
          <div className="w-3/4 space-y-6">
            {education.map(edu => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-base font-medium" style={{ color: theme.color }}>{edu.degree} {edu.field && `in ${edu.field}`}</h3>
                  <span className="text-xs font-mono text-[#9ca3af]">{edu.startDate} - {edu.endDate}</span>
                </div>
                <div className="text-sm text-[#111827]">{edu.institution}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section className="flex gap-8">
          <div className="w-1/4 text-right">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-[#9ca3af]">Expertise</h2>
          </div>
          <div className="w-3/4 grid grid-cols-2 gap-x-4 gap-y-4">
            {skills.map(cat => (
              <div key={cat.id} className="text-sm">
                <span className="block font-medium mb-1" style={{ color: theme.color }}>{cat.name}</span>
                <span className="text-[#4b5563] text-xs leading-relaxed">{cat.skills.join(' • ')}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
