import { Resume } from '../../types';

export default function ClassicTemplate({ resume }: { resume: Resume }) {
  const { personalInfo, summary, experience, education, skills, theme } = resume;

  return (
    <div className={`p-10 ${theme.font} text-[#111827] bg-white min-h-[11in]`}>
      <header className="text-center mb-6">
        <h1 className="text-4xl font-bold mb-2 uppercase tracking-wide">{personalInfo.fullName || 'Your Name'}</h1>
        <div className="text-sm font-medium mb-2 border-y py-1 border-gray-300" style={{ color: theme.color }}>
          {personalInfo.title || 'Professional Title'}
        </div>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-[#4b5563] mt-2">
          {personalInfo.address && <span>{personalInfo.address}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.email && <span>• {personalInfo.email}</span>}
          {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
        </div>
      </header>

      {summary && (
        <section className="mb-6">
          <h2 className="text-lg font-bold mb-2 uppercase tracking-wider text-center" style={{ color: theme.color }}>Summary</h2>
          <p className="text-sm leading-relaxed text-[#374151] text-justify">{summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold mb-3 uppercase tracking-wider border-b border-gray-300 pb-1" style={{ color: theme.color }}>Professional Experience</h2>
          <div className="space-y-4">
            {experience.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-base font-bold text-[#111827]">{exp.company}</h3>
                  <span className="text-sm font-semibold">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <div className="flex justify-between items-baseline mb-2 italic">
                  <span className="text-sm text-[#374151]">{exp.position}</span>
                  <span className="text-xs text-[#6b7280]">{exp.location}</span>
                </div>
                <ul className="list-disc list-outside ml-5 text-sm text-[#4b5563] space-y-1">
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
          <h2 className="text-lg font-bold mb-3 uppercase tracking-wider border-b border-gray-300 pb-1" style={{ color: theme.color }}>Education</h2>
          <div className="space-y-3">
            {education.map(edu => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="text-base font-bold text-[#111827]">{edu.institution}</h3>
                  <span className="text-sm font-semibold">{edu.startDate} - {edu.endDate}</span>
                </div>
                <span className="text-sm text-[#374151] italic">{edu.degree} {edu.field && `in ${edu.field}`}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold mb-3 uppercase tracking-wider border-b border-gray-300 pb-1" style={{ color: theme.color }}>Skills & Expertise</h2>
          <div className="space-y-2">
            {skills.map(cat => (
              <div key={cat.id} className="text-sm">
                <span className="font-bold text-[#111827] mr-2">{cat.name}:</span>
                <span className="text-[#4b5563]">{cat.skills.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
