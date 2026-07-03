import { useEffect, useState } from 'react';
import { collection, query, where, getDocs, deleteDoc, doc, setDoc } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { useResumeStore } from '../store';
import { FileText, Plus, MoreVertical, Trash2, Edit2, LogOut } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { Resume } from '../types';

export default function Dashboard({ onEdit, onSignOut }: { onEdit: () => void, onSignOut: () => void }) {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);
  const setCurrentResume = useResumeStore((state) => state.setCurrentResume);

  const fetchResumes = async () => {
    if (!auth.currentUser) return;
    try {
      const q = query(collection(db, 'resumes'), where('userId', '==', auth.currentUser.uid));
      const querySnapshot = await getDocs(q);
      const data: Resume[] = [];
      querySnapshot.forEach((doc) => {
        data.push(doc.data() as Resume);
      });
      setResumes(data);
    } catch (error) {
      console.error("Error fetching resumes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const handleCreateNew = () => {
    setCurrentResume({
      id: uuidv4(),
      userId: auth.currentUser!.uid,
      title: 'Untitled Resume',
      personalInfo: { fullName: '', title: '', email: '', phone: '', address: '', linkedin: '', github: '', portfolio: '' },
      summary: '',
      experience: [],
      education: [],
      skills: [],
      projects: [],
      theme: { template: 'modern', color: '#2563eb', font: 'font-sans' },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    onEdit();
  };

  const handleEdit = (resume: Resume) => {
    setCurrentResume(resume);
    onEdit();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this resume?')) {
      try {
        await deleteDoc(doc(db, 'resumes', id));
        setResumes(resumes.filter(r => r.id !== id));
      } catch (error) {
        console.error("Error deleting resume:", error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">AI Resume Builder</span>
            </div>
            <div className="flex items-center">
              <span className="mr-4 text-sm text-gray-600">{auth.currentUser?.email}</span>
              <button
                onClick={onSignOut}
                className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-700"
              >
                <LogOut className="h-4 w-4 mr-1" />
                Sign out
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-gray-900">My Resumes</h1>
          <button
            onClick={handleCreateNew}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create New
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading your resumes...</div>
        ) : resumes.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-gray-200 border-dashed">
            <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900">No resumes yet</h3>
            <p className="mt-1 text-sm text-gray-500">Get started by creating a new AI-powered resume.</p>
            <button
              onClick={handleCreateNew}
              className="mt-6 inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="h-5 w-5 mr-2" />
              Create First Resume
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resumes.map((resume) => (
              <div key={resume.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900 truncate" title={resume.title}>
                      {resume.title}
                    </h3>
                    <div className="flex items-center space-x-2">
                      <button onClick={() => handleEdit(resume)} className="p-1 text-gray-400 hover:text-blue-600">
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button onClick={() => handleDelete(resume.id)} className="p-1 text-gray-400 hover:text-red-600">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-1 text-sm text-gray-500 truncate">{resume.personalInfo.fullName || 'No Name'}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                    <span>{new Date(resume.updatedAt).toLocaleDateString()}</span>
                    <span className="px-2 py-1 bg-gray-100 rounded-full">{resume.theme.template}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
