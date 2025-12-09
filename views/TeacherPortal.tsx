import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Users, AlertTriangle, Brain, Plus, Calendar, Search } from 'lucide-react';
import { ChatInterface } from '../components/ChatInterface';
import { Teacher } from '../types';

interface TeacherPortalProps {
  teacher: Teacher;
}

export const TeacherPortal: React.FC<TeacherPortalProps> = ({ teacher }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'coteacher'>('overview');

  // Mock Emotion Heatmap Data
  const classEmotionData = [
    { name: 'Happy', count: 12, color: '#A7E9AF' },
    { name: 'Calm', count: 8, color: '#8EC5FC' },
    { name: 'Tired', count: 5, color: '#E5E7EB' },
    { name: 'Stressed', count: 3, color: '#FF6B6B' },
  ];

  const studentsAtRisk = [
    { name: 'Alex M.', issue: 'High Stress', trend: 'down' },
    { name: 'Sarah K.', issue: 'Low Focus', trend: 'flat' },
  ];

  const renderOverview = () => (
    <div className="space-y-6 animate-fadeIn">
      <header>
        <h1 className="text-3xl font-bold text-primary">Smart Teacher Hub</h1>
        <p className="text-gray-600">Overview for Grade 5 - Science</p>
      </header>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-primary">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-500 text-sm">Active Students</p>
              <h3 className="text-3xl font-bold text-primary">28/30</h3>
            </div>
            <Users className="text-primary-light" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-accent-coral">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-500 text-sm">Needs Attention</p>
              <h3 className="text-3xl font-bold text-accent-coral">2</h3>
            </div>
            <AlertTriangle className="text-accent-coral" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-secondary-green">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-500 text-sm">Class Avg Mastery</p>
              <h3 className="text-3xl font-bold text-secondary-green">76%</h3>
            </div>
            <Brain className="text-secondary-green" />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Emotion Heatmap */}
        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="font-bold text-lg text-primary mb-4">Real-time Emotion Heatmap</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classEmotionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0"/>
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {classEmotionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-3 bg-red-50 rounded-lg flex items-center gap-3 text-sm text-red-800">
             <AlertTriangle className="w-4 h-4" />
             <span>Alert: 3 students are feeling stressed before the test. Suggest a breathing break?</span>
          </div>
        </div>

        {/* AI Co-Teacher Quick Access */}
        <div className="bg-primary text-white p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
                <Brain className="w-6 h-6 text-secondary-teal" />
                <h3 className="font-bold text-lg">AI Co-Teacher</h3>
            </div>
            <p className="opacity-80 text-sm mb-6">Need a quick lesson plan adjustment or a generated quiz?</p>
            <button onClick={() => setActiveTab('coteacher')} className="w-full bg-white/10 hover:bg-white/20 p-3 rounded-lg text-left text-sm transition">
               ✨ "Create a 5-question quiz on Photosynthesis"
            </button>
            <button onClick={() => setActiveTab('coteacher')} className="w-full bg-white/10 hover:bg-white/20 p-3 rounded-lg text-left text-sm mt-2 transition">
               ✨ "Suggest an activity for tired students"
            </button>
          </div>
          <button onClick={() => setActiveTab('coteacher')} className="mt-4 bg-secondary-teal text-white py-2 px-4 rounded-lg font-bold hover:bg-teal-600 transition self-start">
            Open Co-Teacher Panel
          </button>
        </div>
      </div>
      
      {/* At Risk List */}
      <div className="bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="font-bold text-lg text-primary mb-4">Intervention Needed</h3>
          <div className="space-y-3">
              {studentsAtRisk.map((s, i) => (
                  <div key={i} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-600">{s.name[0]}</div>
                          <div>
                              <div className="font-bold text-primary">{s.name}</div>
                              <div className="text-xs text-red-500 font-medium">{s.issue}</div>
                          </div>
                      </div>
                      <div className="flex gap-2">
                          <button className="text-xs px-3 py-1 border border-primary text-primary rounded-full hover:bg-primary hover:text-white transition">View Profile</button>
                          <button className="text-xs px-3 py-1 bg-secondary-teal text-white rounded-full hover:bg-teal-600 transition">Send Support</button>
                      </div>
                  </div>
              ))}
          </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-bg flex flex-col">
      {/* Top Nav for Teacher */}
      <nav className="bg-primary text-white p-4 flex justify-between items-center shadow-md z-20">
        <div className="flex items-center gap-8">
            <div className="text-2xl font-bold">EDY<span className="text-secondary-teal">ZEN</span> <span className="text-xs font-normal opacity-70 ml-2">TEACHER PORTAL</span></div>
            <div className="hidden md:flex gap-6 text-sm">
                <button onClick={() => setActiveTab('overview')} className={`opacity-80 hover:opacity-100 ${activeTab === 'overview' ? 'font-bold border-b-2 border-secondary-teal' : ''}`}>Dashboard</button>
                <button onClick={() => setActiveTab('students')} className={`opacity-80 hover:opacity-100 ${activeTab === 'students' ? 'font-bold border-b-2 border-secondary-teal' : ''}`}>Students</button>
                <button onClick={() => setActiveTab('coteacher')} className={`opacity-80 hover:opacity-100 ${activeTab === 'coteacher' ? 'font-bold border-b-2 border-secondary-teal' : ''}`}>AI Co-Teacher</button>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-secondary-teal flex items-center justify-center font-bold">T</div>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl w-full mx-auto p-6">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'coteacher' && (
            <div className="animate-fadeIn grid md:grid-cols-3 gap-6">
                <div className="md:col-span-1 space-y-4">
                    <h2 className="text-2xl font-bold text-primary">AI Command Center</h2>
                    <p className="text-gray-600 text-sm">Use Gemini 2.5 to generate resources or analyze behaviors.</p>
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                        <h4 className="font-bold mb-2">Quick Actions</h4>
                        <ul className="space-y-2 text-sm text-primary underline cursor-pointer">
                            <li>Generate Quiz (Fractions)</li>
                            <li>Create Lesson Plan (Grade 5)</li>
                            <li>Draft Parent Email (Progress)</li>
                        </ul>
                    </div>
                </div>
                <div className="md:col-span-2">
                    <ChatInterface userRole="teacher" userName={teacher.name} />
                </div>
            </div>
        )}
        {activeTab === 'students' && <div className="text-center py-20 text-gray-500">Student roster database connection...</div>}
      </main>
    </div>
  );
};