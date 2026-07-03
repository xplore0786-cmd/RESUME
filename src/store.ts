import { create } from 'zustand';
import { Resume } from './types';
import { v4 as uuidv4 } from 'uuid';

interface ResumeStore {
  currentResume: Resume | null;
  setCurrentResume: (resume: Resume | null) => void;
  updatePersonalInfo: (info: Partial<Resume['personalInfo']>) => void;
  updateSummary: (summary: string) => void;
  addExperience: () => void;
  updateExperience: (id: string, exp: Partial<Resume['experience'][0]>) => void;
  removeExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, edu: Partial<Resume['education'][0]>) => void;
  removeEducation: (id: string) => void;
  updateTheme: (theme: Partial<Resume['theme']>) => void;
  addSkillCategory: () => void;
  updateSkillCategory: (id: string, name: string, skills: string[]) => void;
  removeSkillCategory: (id: string) => void;
}

const defaultResume: Resume = {
  id: '',
  userId: '',
  title: 'Untitled Resume',
  personalInfo: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
    github: '',
    portfolio: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  theme: {
    template: 'modern',
    color: '#2563eb',
    font: 'font-sans',
  },
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const useResumeStore = create<ResumeStore>((set) => ({
  currentResume: { ...defaultResume, id: uuidv4() },
  setCurrentResume: (resume) => set({ currentResume: resume }),
  
  updatePersonalInfo: (info) => set((state) => ({
    currentResume: state.currentResume ? {
      ...state.currentResume,
      personalInfo: { ...state.currentResume.personalInfo, ...info }
    } : null
  })),

  updateSummary: (summary) => set((state) => ({
    currentResume: state.currentResume ? { ...state.currentResume, summary } : null
  })),

  addExperience: () => set((state) => ({
    currentResume: state.currentResume ? {
      ...state.currentResume,
      experience: [...state.currentResume.experience, {
        id: uuidv4(),
        company: '',
        position: '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        responsibilities: []
      }]
    } : null
  })),

  updateExperience: (id, exp) => set((state) => ({
    currentResume: state.currentResume ? {
      ...state.currentResume,
      experience: state.currentResume.experience.map(e => e.id === id ? { ...e, ...exp } : e)
    } : null
  })),

  removeExperience: (id) => set((state) => ({
    currentResume: state.currentResume ? {
      ...state.currentResume,
      experience: state.currentResume.experience.filter(e => e.id !== id)
    } : null
  })),

  addEducation: () => set((state) => ({
    currentResume: state.currentResume ? {
      ...state.currentResume,
      education: [...state.currentResume.education, {
        id: uuidv4(),
        institution: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: '',
        gpa: ''
      }]
    } : null
  })),

  updateEducation: (id, edu) => set((state) => ({
    currentResume: state.currentResume ? {
      ...state.currentResume,
      education: state.currentResume.education.map(e => e.id === id ? { ...e, ...edu } : e)
    } : null
  })),

  removeEducation: (id) => set((state) => ({
    currentResume: state.currentResume ? {
      ...state.currentResume,
      education: state.currentResume.education.filter(e => e.id !== id)
    } : null
  })),

  updateTheme: (theme) => set((state) => ({
    currentResume: state.currentResume ? {
      ...state.currentResume,
      theme: { ...state.currentResume.theme, ...theme }
    } : null
  })),

  addSkillCategory: () => set((state) => ({
    currentResume: state.currentResume ? {
      ...state.currentResume,
      skills: [...state.currentResume.skills, { id: uuidv4(), name: '', skills: [] }]
    } : null
  })),

  updateSkillCategory: (id, name, skills) => set((state) => ({
    currentResume: state.currentResume ? {
      ...state.currentResume,
      skills: state.currentResume.skills.map(s => s.id === id ? { ...s, name, skills } : s)
    } : null
  })),

  removeSkillCategory: (id) => set((state) => ({
    currentResume: state.currentResume ? {
      ...state.currentResume,
      skills: state.currentResume.skills.filter(s => s.id !== id)
    } : null
  }))
}));
