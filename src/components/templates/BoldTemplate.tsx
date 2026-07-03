import { Resume } from '../../types';

export default function BoldTemplate({ resume }: { resume: Resume }) {
  const { personalInfo, summary, experience, education, skills, theme } = resume;

  return (
    <div className={`p-10 ${theme.font} text-[#111827] bg-white min-h-[11in]`}>
      <header className="mb-8 border-l-8 pl-6" style={{ borderColor: theme.color }}>
        <h1 className="text-5xl font-black tracking-tighter uppercase mb-2 text-[#111827]">{personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-xl font-bold tracking-widest uppercase" style={{ color: theme.color }}>{personalInfo.title || 'Professional Title'}</p>
        
        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-xs font-bold text-[#4b5563]">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.address && <span>{personalInfo.address}</span>}
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
        </div>
      </header>

      <div className="flex gap-10">
        <div className="w-2/3">
          {summary && (
            <section className="mb-8">
              <h2 className="text-2xl font-black uppercase tracking-tighter mb-4" style={{ color: theme.color }}>Profile</h2>
              <p className="text-sm font-medium leading-relaxed text-[#374151]">{summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section className="mb-8">
              <h2 className="text-2xl font-black uppercase tracking-tighter mb-4" style={{ color: theme.color }}>Experience</h2>
              <div className="space-y-6">
                {experience.map(exp => (
                  <div key={exp.id}>
                    <h3 className="text-lg font-bold text-[#111827] uppercase">{exp.position}</h3>
                    <div className="text-sm font-bold text-[#4b5563] mb-2">{exp.company} // {exp.location}</div>
                    <div className="text-xs font-bold text-white px-2 py-1 inline-block mb-3" style={{ backgroundColor: theme.color }}>
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </div>
                    <ul className="list-square list-inside text-sm text-[#374151] space-y-1 font-medium">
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

        <div className="w-1/3 space-y-8">
          {education.length > 0 && (
            <section>
              <h2 className="text-2xl font-black uppercase tracking-tighter mb-4" style={{ color: theme.color }}>Education</h2>
              <div className="space-y-6">
                {education.map(edu => (
                  <div key={edu.id}>
                    <h3 className="text-sm font-bold text-[#111827] uppercase leading-tight">{edu.degree} <br/> {edu.field && `in ${edu.field}`}</h3>
                    <div className="text-sm font-bold text-[#4b5563] mt-1">{edu.institution}</div>
                    <div className="text-xs font-bold text-white px-2 py-1 inline-block mt-2" style={{ backgroundColor: theme.color }}>
                      {edu.startDate} - {edu.endDate}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <h2 className="text-2xl font-black uppercase tracking-tighter mb-4" style={{ color: theme.color }}>Skills</h2>
              <div className="space-y-4">
                {skills.map(cat => (
                  <div key={cat.id}>
                    <h3 className="text-sm font-bold text-[#111827] uppercase border-b-2 pb-1 mb-2 border-[#111827]">{cat.name}</h3>
                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((skill, i) => (
                        <span key={i} className="text-xs font-bold px-2 py-1 bg-gray-200 text-gray-800">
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
    </div>
  );
}
