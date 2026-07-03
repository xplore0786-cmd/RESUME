import { Resume } from '../../types';

export default function CorporateTemplate({ resume }: { resume: Resume }) {
  const { personalInfo, summary, experience, education, skills, theme } = resume;

  return (
    <div className={`p-10 ${theme.font} text-[#111827] bg-white min-h-[11in]`}>
      <header className="border-b-4 pb-4 mb-6" style={{ borderColor: theme.color }}>
        <h1 className="text-4xl font-bold text-[#111827] mb-1">{personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-lg font-semibold text-[#4b5563]">{personalInfo.title || 'Professional Title'}</p>
        
        <div className="flex flex-wrap gap-4 mt-3 text-xs font-medium text-[#4b5563]">
          {personalInfo.address && <span>{personalInfo.address}</span>}
          {personalInfo.phone && <span>| {personalInfo.phone}</span>}
          {personalInfo.email && <span>| {personalInfo.email}</span>}
          {personalInfo.linkedin && <span>| {personalInfo.linkedin}</span>}
        </div>
      </header>

      {summary && (
        <section className="mb-6">
          <h2 className="text-base font-bold uppercase tracking-wider bg-gray-100 p-2 mb-3" style={{ color: theme.color, borderLeftWidth: '4px', borderLeftColor: theme.color }}>Summary</h2>
          <p className="text-sm leading-relaxed text-[#374151] px-2">{summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-base font-bold uppercase tracking-wider bg-gray-100 p-2 mb-4" style={{ color: theme.color, borderLeftWidth: '4px', borderLeftColor: theme.color }}>Experience</h2>
          <div className="space-y-6 px-2">
            {experience.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-base font-bold text-[#111827]">{exp.position}</h3>
                  <span className="text-sm font-semibold">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-sm font-medium text-[#4b5563]">{exp.company}</span>
                  <span className="text-xs text-[#6b7280]">{exp.location}</span>
                </div>
                <ul className="list-disc list-outside ml-4 text-sm text-[#374151] space-y-1">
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
          <h2 className="text-base font-bold uppercase tracking-wider bg-gray-100 p-2 mb-4" style={{ color: theme.color, borderLeftWidth: '4px', borderLeftColor: theme.color }}>Education</h2>
          <div className="space-y-4 px-2">
            {education.map(edu => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-base font-bold text-[#111827]">{edu.institution}</h3>
                  <span className="text-sm font-semibold">{edu.startDate} - {edu.endDate}</span>
                </div>
                <div className="text-sm text-[#4b5563] font-medium">{edu.degree} {edu.field && `in ${edu.field}`}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-base font-bold uppercase tracking-wider bg-gray-100 p-2 mb-4" style={{ color: theme.color, borderLeftWidth: '4px', borderLeftColor: theme.color }}>Skills</h2>
          <div className="space-y-2 px-2">
            {skills.map(cat => (
              <div key={cat.id} className="flex text-sm">
                <span className="w-1/4 font-bold text-[#111827]">{cat.name}</span>
                <span className="w-3/4 text-[#374151]">{cat.skills.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
