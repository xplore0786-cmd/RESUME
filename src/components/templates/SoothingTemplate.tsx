import { Resume } from '../../types';

export default function SoothingTemplate({ resume }: { resume: Resume }) {
  const { personalInfo, summary, experience, education, skills, theme } = resume;

  return (
    <div className={`flex flex-col min-h-[11in] ${theme.font} text-[#111827] bg-white`}>
      {/* Header */}
      <header className="px-10 py-8 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold mb-1">{personalInfo.fullName || 'Your Name'}</h1>
          <p className="text-lg font-semibold text-[#4b5563]">{personalInfo.title || 'Professional Title'}</p>
        </div>
        <div className="text-xs text-[#4b5563] text-right space-y-1">
          {personalInfo.phone && <div>{personalInfo.phone}</div>}
          {personalInfo.email && <div>{personalInfo.email}</div>}
          {personalInfo.linkedin && <div>{personalInfo.linkedin}</div>}
          {personalInfo.address && <div>{personalInfo.address}</div>}
        </div>
      </header>

      {/* Summary Banner */}
      {summary && (
        <section className="px-10 py-6 text-white" style={{ backgroundColor: theme.color }}>
          <p className="text-sm leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Two Column Layout */}
      <div className="flex px-10 py-8 gap-8">
        {/* Left Column (Main) */}
        <div className="w-2/3 space-y-6">
          {experience.length > 0 && (
            <section>
              <h2 className="text-lg font-bold flex items-center gap-2 mb-4" style={{ color: theme.color }}>
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.color }}></span>
                Experience
              </h2>
              <div className="space-y-6 ml-4 border-l-2 border-gray-200 pl-4">
                {experience.map(exp => (
                  <div key={exp.id} className="relative">
                    <div className="absolute w-3 h-3 bg-white border-2 rounded-full -left-[23px] top-1" style={{ borderColor: theme.color }}></div>
                    <h3 className="text-sm font-bold text-[#111827]">{exp.company}</h3>
                    <div className="flex justify-between items-baseline mb-2">
                      <span className="text-sm font-semibold">{exp.position}</span>
                      <span className="text-xs px-2 py-1 text-white rounded-md" style={{ backgroundColor: theme.color }}>
                        {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                      </span>
                    </div>
                    <div className="text-xs text-[#6b7280] italic mb-2">{exp.location}</div>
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

          {education.length > 0 && (
            <section>
              <h2 className="text-lg font-bold flex items-center gap-2 mb-4" style={{ color: theme.color }}>
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.color }}></span>
                Education
              </h2>
              <div className="space-y-6 ml-4 border-l-2 border-gray-200 pl-4">
                {education.map(edu => (
                  <div key={edu.id} className="relative">
                    <div className="absolute w-3 h-3 bg-white border-2 rounded-full -left-[23px] top-1" style={{ borderColor: theme.color }}></div>
                    <h3 className="text-sm font-bold text-[#111827]">{edu.institution}</h3>
                    <div className="flex justify-between items-baseline mb-2">
                      <span className="text-sm font-semibold">{edu.degree} {edu.field && `in ${edu.field}`}</span>
                      <span className="text-xs px-2 py-1 text-white rounded-md" style={{ backgroundColor: theme.color }}>
                        {edu.startDate} - {edu.endDate}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column (Sidebar) */}
        <div className="w-1/3 space-y-6">
          {skills.length > 0 && (
            <section>
              <h2 className="text-lg font-bold flex items-center gap-2 mb-4" style={{ color: theme.color }}>
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.color }}></span>
                Skills
              </h2>
              <div className="space-y-4 ml-4">
                {skills.map(cat => (
                  <div key={cat.id}>
                    <h3 className="text-xs font-bold text-[#111827] mb-2">{cat.name}</h3>
                    <ul className="list-disc list-outside ml-4 text-xs text-[#4b5563] space-y-1">
                      {cat.skills.map((skill, i) => (
                        <li key={i}>{skill}</li>
                      ))}
                    </ul>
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
