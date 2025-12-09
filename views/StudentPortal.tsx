import React, { useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, Tooltip, CartesianGrid } from 'recharts';
import { LayoutDashboard, BookOpen, Heart, Trophy, Zap, Smile, Volume2, User as UserIcon } from 'lucide-react';
import { MoodSelector } from '../components/MoodSelector';
import { ChatInterface } from '../components/ChatInterface';
import { Button } from '../components/Button';
import { Student, MoodType } from '../types';

interface StudentPortalProps {
  student: Student;
}

export const StudentPortal: React.FC<StudentPortalProps> = ({ student }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'lessons' | 'wellness'>('dashboard');
  const [mood, setMood] = useState<MoodType>(null);
  const [showMoodModal, setShowMoodModal] = useState(true);

  // Mock Data
  const performanceData = [
    { day: 'Mon', score: 65, focus: 30 },
    { day: 'Tue', score: 70, focus: 45 },
    { day: 'Wed', score: 68, focus: 40 },
    { day: 'Thu', score: 75, focus: 60 },
    { day: 'Fri', score: 82, focus: 55 },
    { day: 'Sat', score: 88, focus: 70 },
    { day: 'Sun', score: 90, focus: 75 },
  ];

  const handleMoodSelect = (m: MoodType) => {
    setMood(m);
    setShowMoodModal(false);
  };

  const renderDashboard = () => (
    <div className="space-y-6 animate-fadeIn">
      {/* Greeting & Mood Check-in Summary */}
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-primary">Hi, {student.name}! 👋</h1>
          <p className="text-gray-600">Ready to grow today?</p>
        </div>
        <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
          <span className="text-sm font-medium">Current Vibe:</span>
          {mood ? (
            <span className="bg-primary-light px-3 py-1 rounded-full text-primary font-bold">{mood}</span>
          ) : (
            <button onClick={() => setShowMoodModal(true)} className="text-accent-coral underline text-sm">Check in</button>
          )}
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-accent-yellow">
          <div className="flex items-center gap-2 text-gray-500 text-sm mb-1"><Zap className="w-4 h-4" /> Streak</div>
          <div className="text-2xl font-bold">{student.streak} Days 🔥</div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-secondary-green">
          <div className="flex items-center gap-2 text-gray-500 text-sm mb-1"><Trophy className="w-4 h-4" /> Mastery</div>
          <div className="text-2xl font-bold">Strong 💪</div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-primary">
          <div className="flex items-center gap-2 text-gray-500 text-sm mb-1"><Smile className="w-4 h-4" /> Focus</div>
          <div className="text-2xl font-bold">45m today</div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-secondary-teal">
          <div className="flex items-center gap-2 text-gray-500 text-sm mb-1"><BookOpen className="w-4 h-4" /> Goal</div>
          <div className="text-2xl font-bold">80%</div>
        </div>
      </div>

      {/* Main Content Split: Chat vs Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
           {/* Performance Graph */}
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
             <h3 className="text-lg font-bold text-primary mb-4">You vs You (Growth)</h3>
             <div className="h-64">
               <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={performanceData}>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                   <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
                   <Tooltip 
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                   />
                   <Line type="monotone" dataKey="score" stroke="#A7E9AF" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
                   <Line type="monotone" dataKey="focus" stroke="#8EC5FC" strokeWidth={3} dot={{r: 4}} />
                 </LineChart>
               </ResponsiveContainer>
             </div>
             <p className="text-xs text-center text-gray-400 mt-2">Green: Mastery Score | Blue: Focus Minutes</p>
           </div>

           {/* Recommended Lesson */}
           <div className="bg-gradient-to-r from-primary to-primary-light p-6 rounded-2xl text-white flex justify-between items-center">
             <div>
               <h3 className="text-xl font-bold mb-1">Continue: Fractions</h3>
               <p className="opacity-90 text-sm mb-4">You're 60% through. Let's finish the quiz!</p>
               <Button variant="accent" className="text-primary font-bold">Resume Learning</Button>
             </div>
             <div className="bg-white/20 p-4 rounded-full">
               <BookOpen className="w-8 h-8" />
             </div>
           </div>
        </div>

        {/* AI Companion Sidebar */}
        <div className="md:col-span-1">
          <ChatInterface userRole="student" userName={student.name} />
        </div>
      </div>
    </div>
  );

  const renderWellness = () => (
    <div className="space-y-6 animate-fadeIn">
        <h2 className="text-2xl font-bold text-primary">Mental Wellness Zone 🌿</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-secondary-teal/20 p-6 rounded-2xl border border-secondary-teal flex flex-col items-center text-center hover:bg-secondary-teal/30 transition cursor-pointer">
                <Volume2 className="w-12 h-12 text-secondary-teal mb-3" />
                <h3 className="font-bold text-lg text-primary">Guided Breathing</h3>
                <p className="text-sm text-gray-600">2 minutes to reset your focus.</p>
            </div>
            <div className="bg-primary-light/20 p-6 rounded-2xl border border-primary-light flex flex-col items-center text-center hover:bg-primary-light/30 transition cursor-pointer">
                <Heart className="w-12 h-12 text-primary-light mb-3" />
                <h3 className="font-bold text-lg text-primary">Gratitude Journal</h3>
                <p className="text-sm text-gray-600">Write 3 things you are happy about.</p>
            </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="font-bold mb-4">Daily Affirmation</h3>
            <blockquote className="text-xl italic text-gray-600 border-l-4 border-accent-yellow pl-4">
                "I am capable of learning difficult things. Challenges help my brain grow."
            </blockquote>
        </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-bg flex">
      {/* Sidebar Nav */}
      <nav className="w-20 lg:w-64 bg-white border-r border-gray-100 flex flex-col p-4 fixed h-full z-10 hidden md:flex">
        <div className="text-2xl font-bold text-primary mb-10 pl-2">EDY<span className="text-secondary-teal">ZEN</span></div>
        <div className="space-y-2">
          <button onClick={() => setActiveTab('dashboard')} className={`flex items-center gap-3 w-full p-3 rounded-xl transition ${activeTab === 'dashboard' ? 'bg-primary-light text-primary font-bold' : 'text-gray-500 hover:bg-gray-50'}`}>
            <LayoutDashboard className="w-5 h-5" /> <span className="hidden lg:block">Home</span>
          </button>
          <button onClick={() => setActiveTab('lessons')} className={`flex items-center gap-3 w-full p-3 rounded-xl transition ${activeTab === 'lessons' ? 'bg-primary-light text-primary font-bold' : 'text-gray-500 hover:bg-gray-50'}`}>
            <BookOpen className="w-5 h-5" /> <span className="hidden lg:block">Lessons</span>
          </button>
          <button onClick={() => setActiveTab('wellness')} className={`flex items-center gap-3 w-full p-3 rounded-xl transition ${activeTab === 'wellness' ? 'bg-primary-light text-primary font-bold' : 'text-gray-500 hover:bg-gray-50'}`}>
            <Heart className="w-5 h-5" /> <span className="hidden lg:block">Wellness</span>
          </button>
        </div>
      </nav>

      {/* Main Area */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 overflow-y-auto">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'wellness' && renderWellness()}
        {activeTab === 'lessons' && <div className="text-center py-20 text-gray-500">Lesson Modules loaded from Database...</div>}
      </main>

      {/* Mood Modal */}
      {showMoodModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl transform animate-scaleIn">
            <h2 className="text-2xl font-bold text-center text-primary mb-2">How are you feeling?</h2>
            <p className="text-center text-gray-500 mb-6">Your vibe changes your learning path.</p>
            <MoodSelector selectedMood={mood} onSelect={handleMoodSelect} />
            <button onClick={() => setShowMoodModal(false)} className="mt-6 w-full text-gray-400 text-sm hover:text-gray-600">Skip for now</button>
          </div>
        </div>
      )}
    </div>
  );
};