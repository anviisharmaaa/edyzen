import React, { useState } from 'react';
import { AppView, User, Student, Teacher } from './types';
import { Onboarding } from './views/Onboarding';
import { StudentPortal } from './views/StudentPortal';
import { TeacherPortal } from './views/TeacherPortal';
import { Button } from './components/Button';

// Mock Users for instant login testing
const MOCK_STUDENT: Student = {
  id: 's1',
  name: 'Leo',
  role: 'student',
  grade: '5',
  streak: 12,
  points: 450,
  mood: null
};

const MOCK_TEACHER: Teacher = {
  id: 't1',
  name: 'Mrs. Davis',
  role: 'teacher',
  subject: 'Science',
  experience: 8
};

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.LANDING);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Landing Page
  if (view === AppView.LANDING) {
    return (
      <div className="min-h-screen bg-neutral-bg flex flex-col">
        {/* Hero Section */}
        <header className="bg-primary text-white p-6 shadow-lg">
           <div className="max-w-7xl mx-auto flex justify-between items-center">
             <h1 className="text-3xl font-bold tracking-tight">EDY<span className="text-secondary-teal">ZEN</span></h1>
             <button className="text-sm font-medium hover:text-secondary-teal">About Us</button>
           </div>
        </header>

        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center animate-fadeIn">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Education that <span className="text-secondary-teal">Understands You.</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mb-12">
                A personalized learning platform with Emotional AI monitoring and a smart Co-Teacher assistant.
                <br/><span className="text-sm text-gray-500 mt-2 block">(Prototype v1.0)</span>
            </p>

            <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
                {/* Student Card */}
                <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-gray-100 transform hover:-translate-y-1">
                    <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">🎓</div>
                    <h3 className="text-2xl font-bold text-primary mb-4">I am a Student</h3>
                    <p className="text-gray-500 mb-8">Personalized lessons, gamified growth, and an AI study buddy.</p>
                    <div className="space-y-3">
                        <Button fullWidth onClick={() => setView(AppView.SIGNUP_STUDENT)}>New? Sign Up</Button>
                        <Button fullWidth variant="outline" onClick={() => {
                            setCurrentUser(MOCK_STUDENT);
                            setView(AppView.STUDENT_DASHBOARD);
                        }}>Log In (Demo)</Button>
                    </div>
                </div>

                {/* Teacher Card */}
                <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-gray-100 transform hover:-translate-y-1">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-3xl text-white">🏫</div>
                    <h3 className="text-2xl font-bold text-primary mb-4">I am a Teacher</h3>
                    <p className="text-gray-500 mb-8">Class emotion heatmap, AI lesson planning, and smart analytics.</p>
                    <div className="space-y-3">
                        <Button fullWidth onClick={() => setView(AppView.SIGNUP_TEACHER)}>New? Sign Up</Button>
                        <Button fullWidth variant="outline" onClick={() => {
                             setCurrentUser(MOCK_TEACHER);
                             setView(AppView.TEACHER_DASHBOARD);
                        }}>Log In (Demo)</Button>
                    </div>
                </div>
            </div>
        </main>
        
        <footer className="p-6 text-center text-gray-400 text-sm">
            &copy; 2024 EDYZEN. Powered by Google Gemini 2.5 Flash.
        </footer>
      </div>
    );
  }

  // Onboarding Views
  if (view === AppView.SIGNUP_STUDENT) {
    return (
        <Onboarding 
            role="student" 
            onBack={() => setView(AppView.LANDING)}
            onComplete={(role, data) => {
                const newUser = { ...MOCK_STUDENT, ...data };
                setCurrentUser(newUser);
                setView(AppView.STUDENT_DASHBOARD);
            }} 
        />
    );
  }

  if (view === AppView.SIGNUP_TEACHER) {
    return (
        <Onboarding 
            role="teacher" 
            onBack={() => setView(AppView.LANDING)}
            onComplete={(role, data) => {
                const newUser = { ...MOCK_TEACHER, ...data };
                setCurrentUser(newUser);
                setView(AppView.TEACHER_DASHBOARD);
            }} 
        />
    );
  }

  // Dashboard Views
  if (view === AppView.STUDENT_DASHBOARD && currentUser?.role === 'student') {
      return <StudentPortal student={currentUser as Student} />;
  }

  if (view === AppView.TEACHER_DASHBOARD && currentUser?.role === 'teacher') {
      return <TeacherPortal teacher={currentUser as Teacher} />;
  }

  return <div>Error: Unknown View</div>;
};

export default App;