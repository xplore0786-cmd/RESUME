import { useState, useRef } from 'react';
import { useResumeStore } from '../store';
import { ArrowLeft, Save, Download, Sparkles, Plus, Trash2 } from 'lucide-react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import Preview from './Preview';
import html2pdf from 'html2pdf.js';

export default function Builder({ onBack }: { onBack: () => void }) {
  const currentResume = useResumeStore((state) => state.currentResume);
  const setCurrentResume = useResumeStore((state) => state.setCurrentResume);
  const updatePersonalInfo = useResumeStore((state) => state.updatePersonalInfo);
  const updateSummary = useResumeStore((state) => state.updateSummary);
  const updateTheme = useResumeStore((state) => state.updateTheme);
  const addExperience = useResumeStore((state) => state.addExperience);
  const updateExperience = useResumeStore((state) => state.updateExperience);
  const removeExperience = useResumeStore((state) => state.removeExperience);
  
  const [activeTab, setActiveTab] = useState('personal');
  const [isSaving, setIsSaving] = useState(false);
  const [isGeneratingAILoading, setIsGeneratingAILoading] = useState(false);
  
  const previewRef = useRef<HTMLDivElement>(null);

  if (!currentResume) return null;

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const updatedResume = { ...currentResume, updatedAt: new Date().toISOString() };
      await setDoc(doc(db, 'resumes', currentResume.id), updatedResume);
      setCurrentResume(updatedResume);
    } catch (error) {
      console.error("Error saving resume:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDownloadPDF = () => {
    if (!previewRef.current) return;
    const element = previewRef.current;
    const opt = {
      margin:       0,
      filename:     `${currentResume.personalInfo.fullName || 'resume'}.pdf`,
      image:        { type: 'jpeg' as const, quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' as const }
    };
    html2pdf().set(opt).from(element).save();
  };

  const generateAISummary = async () => {
    if (!currentResume.personalInfo.title) {
      alert("Please enter a professional title first.");
      return;
    }
    setIsGeneratingAILoading(true);
    try {
      const res = await fetch('/api/generate-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          experienceLevel: "Mid-level",
          targetRole: currentResume.personalInfo.title,
          skills: currentResume.skills.map(s => s.name).join(", ")
        })
      });
      const data = await res.json();
      if (data.summary) {
        updateSummary(data.summary);
      }
    } catch (error) {
      console.error("Failed to generate summary", error);
    } finally {
      setIsGeneratingAILoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar Form */}
      <div className="w-1/2 flex flex-col bg-white border-r border-gray-200 shadow-sm z-10">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <button onClick={onBack} className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-gray-900">
            <ArrowLeft className="h-4 w-4 mr-1" /> Back
          </button>
          <div className="flex items-center space-x-2">
            <button onClick={handleSave} disabled={isSaving} className="inline-flex items-center px-3 py-1.5 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50">
              <Save className="h-4 w-4 mr-1.5 text-gray-500" />
              {isSaving ? 'Saving...' : 'Save'}
            </button>
            <button onClick={handleDownloadPDF} className="inline-flex items-center px-3 py-1.5 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
              <Download className="h-4 w-4 mr-1.5" />
              Download
            </button>
          </div>
        </div>

        <div className="flex border-b border-gray-200 overflow-x-auto hide-scrollbar">
          {['personal', 'summary', 'experience', 'education', 'skills', 'theme'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 ${activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'personal' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" value={currentResume.personalInfo.fullName} onChange={(e) => updatePersonalInfo({ fullName: e.target.value })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Professional Title</label>
                <input type="text" value={currentResume.personalInfo.title} onChange={(e) => updatePersonalInfo({ title: e.target.value })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <input type="email" value={currentResume.personalInfo.email} onChange={(e) => updatePersonalInfo({ email: e.target.value })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Phone</label>
                  <input type="tel" value={currentResume.personalInfo.phone} onChange={(e) => updatePersonalInfo({ phone: e.target.value })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Address</label>
                <input type="text" value={currentResume.personalInfo.address} onChange={(e) => updatePersonalInfo({ address: e.target.value })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border" />
              </div>
            </div>
          )}

          {activeTab === 'summary' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-gray-700">Professional Summary</label>
                <button onClick={generateAISummary} disabled={isGeneratingAILoading} className="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded text-indigo-700 bg-indigo-100 hover:bg-indigo-200">
                  <Sparkles className="h-3.5 w-3.5 mr-1" />
                  {isGeneratingAILoading ? 'Generating...' : 'AI Generate'}
                </button>
              </div>
              <textarea
                rows={6}
                value={currentResume.summary}
                onChange={(e) => updateSummary(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                placeholder="Write a brief professional summary..."
              />
            </div>
          )}

          {activeTab === 'experience' && (
            <div className="space-y-6">
              {currentResume.experience.map((exp, index) => (
                <div key={exp.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50 relative group">
                  <button onClick={() => removeExperience(exp.id)} className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700">Company</label>
                      <input type="text" value={exp.company} onChange={(e) => updateExperience(exp.id, { company: e.target.value })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-xs p-2 border" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700">Position</label>
                      <input type="text" value={exp.position} onChange={(e) => updateExperience(exp.id, { position: e.target.value })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-xs p-2 border" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700">Start Date</label>
                      <input type="text" placeholder="MM/YYYY" value={exp.startDate} onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-xs p-2 border" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700">End Date</label>
                      <input type="text" placeholder="MM/YYYY or Present" value={exp.endDate} onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })} disabled={exp.current} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-xs p-2 border disabled:opacity-50" />
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-medium text-gray-700">Responsibilities (one per line)</label>
                      <button onClick={async () => {
                        const original = exp.responsibilities.join('\n');
                        if (!original) return;
                        try {
                          const res = await fetch('/api/rewrite-bullet', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ originalBullet: original })
                          });
                          const data = await res.json();
                          if (data.bullet) {
                            updateExperience(exp.id, { responsibilities: data.bullet.split('\n').filter(Boolean) });
                          }
                        } catch (err) {
                          console.error(err);
                        }
                      }} className="inline-flex items-center px-2 py-1 text-xs font-medium text-indigo-600 hover:text-indigo-800">
                        <Sparkles className="h-3 w-3 mr-1" /> AI Rewrite
                      </button>
                    </div>
                    <textarea
                      rows={4}
                      value={exp.responsibilities.join('\n')}
                      onChange={(e) => updateExperience(exp.id, { responsibilities: e.target.value.split('\n') })}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-xs p-2 border"
                    />
                  </div>
                </div>
              ))}
              <button onClick={addExperience} className="w-full flex justify-center items-center py-2 px-4 border border-dashed border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                <Plus className="h-4 w-4 mr-2" />
                Add Experience
              </button>
            </div>
          )}

          {activeTab === 'education' && (
            <div className="space-y-6">
              {currentResume.education.map((edu) => (
                <div key={edu.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50 relative group">
                  <button onClick={() => useResumeStore.getState().removeEducation(edu.id)} className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700">Institution</label>
                      <input type="text" value={edu.institution} onChange={(e) => useResumeStore.getState().updateEducation(edu.id, { institution: e.target.value })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-xs p-2 border" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700">Degree</label>
                      <input type="text" value={edu.degree} onChange={(e) => useResumeStore.getState().updateEducation(edu.id, { degree: e.target.value })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-xs p-2 border" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700">Start Date</label>
                      <input type="text" value={edu.startDate} onChange={(e) => useResumeStore.getState().updateEducation(edu.id, { startDate: e.target.value })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-xs p-2 border" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700">End Date</label>
                      <input type="text" value={edu.endDate} onChange={(e) => useResumeStore.getState().updateEducation(edu.id, { endDate: e.target.value })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-xs p-2 border" />
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={() => useResumeStore.getState().addEducation()} className="w-full flex justify-center items-center py-2 px-4 border border-dashed border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                <Plus className="h-4 w-4 mr-2" />
                Add Education
              </button>
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-6">
              {currentResume.skills.map((category) => (
                <div key={category.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50 relative group">
                  <button onClick={() => useResumeStore.getState().removeSkillCategory(category.id)} className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700">Category Name (e.g. Technical Skills)</label>
                      <input type="text" value={category.name} onChange={(e) => useResumeStore.getState().updateSkillCategory(category.id, e.target.value, category.skills)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-xs p-2 border" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700">Skills (comma separated)</label>
                      <input type="text" value={category.skills.join(', ')} onChange={(e) => useResumeStore.getState().updateSkillCategory(category.id, category.name, e.target.value.split(',').map(s => s.trim()).filter(Boolean))} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-xs p-2 border" />
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={() => useResumeStore.getState().addSkillCategory()} className="w-full flex justify-center items-center py-2 px-4 border border-dashed border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                <Plus className="h-4 w-4 mr-2" />
                Add Skill Category
              </button>
            </div>
          )}

          {activeTab === 'theme' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Template</label>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                  {(['modern', 'minimal', 'executive', 'artistic', 'soothing', 'maverick', 'superb', 'trailblazer', 'classic', 'elegant', 'bold', 'corporate'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => updateTheme({ template: t })}
                      className={`p-3 border rounded-lg text-sm font-medium capitalize transition-all ${currentResume.theme.template === t ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Accent Color</label>
                <div className="flex space-x-3">
                  {['#2563eb', '#16a34a', '#dc2626', '#9333ea', '#475569', '#000000'].map((c) => (
                    <button
                      key={c}
                      onClick={() => updateTheme({ color: c })}
                      className={`w-8 h-8 rounded-full border-2 ${currentResume.theme.color === c ? 'border-gray-900 ring-2 ring-offset-2 ring-gray-400' : 'border-transparent'}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Typography</label>
                <div className="grid grid-cols-3 gap-3">
                  {(['font-sans', 'font-serif', 'font-mono'] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => updateTheme({ font: f })}
                      className={`p-3 border rounded-lg text-sm font-medium transition-all ${f} ${currentResume.theme.font === f ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}
                    >
                      {f.replace('font-', '')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right side Preview */}
      <div className="w-1/2 bg-gray-200 overflow-y-auto flex justify-center py-8">
        <div 
          className="shadow-2xl rounded-sm transform origin-top mx-auto"
          style={{ width: '8.5in', minHeight: '11in', backgroundColor: '#ffffff' }}
          ref={previewRef}
        >
          <Preview resume={currentResume} />
        </div>
      </div>
    </div>
  );
}
