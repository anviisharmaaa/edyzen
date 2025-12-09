import React, { useState } from 'react';
import { Button } from '../components/Button';
import { AppView, UserRole } from '../types';
import { ArrowLeft, CheckCircle, Brain, BookOpen, Clock } from 'lucide-react';

interface OnboardingProps {
  role: UserRole;
  onBack: () => void;
  onComplete: (role: UserRole, data: any) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ role, onBack, onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<any>({});

  // --- Student Assessment Logic (Mock) ---
  const handleStudentStep = () => {
    if (step === 1) {
      // Basic Info
      return (
        <div className="space-y-4 animate-fadeIn">
          <h2 className="text-2xl font-bold text-primary">Let's build your profile</h2>
          <input className="w-full p-3 border rounded-lg" placeholder="Full Name" onChange={e => setFormData({...formData, name: e.target.value})} />
          <input className="w-full p-3 border rounded-lg" placeholder="Age" type="number" />
          <div className="grid grid-cols-2 gap-2">
            <select className="p-3 border rounded-lg" onChange={e => setFormData({...formData, grade: e.target.value})}>
              <option>Select Grade</option>
              <option>Grade 5</option>
              <option>Grade 6</option>
              <option>Grade 7</option>
              <option>Grade 8</option>
            </select>
            <select className="p-3 border rounded-lg">
              <option>Curriculum</option>
              <option>CBSE</option>
              <option>ICSE</option>
              <option>IB</option>
            </select>
          </div>
          <Button fullWidth onClick={() => setStep(2)}>Next: Mini Assessment</Button>
        </div>
      );
    }
    if (step === 2) {
      // Mock Logical Reasoning
      return (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex items-center gap-2 text-primary">
            <Brain className="w-6 h-6" />
            <h2 className="text-xl font-bold">Quick Logic Challenge (1/3)</h2>
          </div>
          <p className="text-gray-600">Which shape comes next in the sequence: 🟥 🟦 🟥 🟦 ...</p>
          <div className="grid grid-cols-2 gap-4">
             <button onClick={() => setStep(3)} className="p-4 border-2 rounded-xl hover:bg-primary-light hover:border-primary transition">🟦</button>
             <button onClick={() => setStep(3)} className="p-4 border-2 rounded-xl hover:bg-primary-light hover:border-primary transition">🟥</button>
             <button onClick={() => setStep(3)} className="p-4 border-2 rounded-xl hover:bg-primary-light hover:border-primary transition">🟩</button>
             <button onClick={() => setStep(3)} className="p-4 border-2 rounded-xl hover:bg-primary-light hover:border-primary transition">🟨</button>
          </div>
        </div>
      );
    }
    if (step === 3) {
        // Learning Style
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center gap-2 text-primary">
              <BookOpen className="w-6 h-6" />
              <h2 className="text-xl font-bold">How do you prefer to learn?</h2>
            </div>
            <div className="space-y-3">
               {['Watching Videos', 'Reading Text', 'Playing Games', 'Interactive Quizzes'].map((style) => (
                   <button 
                    key={style}
                    onClick={() => {
                        setFormData({...formData, learningStyle: style});
                        setStep(4);
                    }} 
                    className="w-full text-left p-4 border rounded-xl hover:bg-secondary-green hover:border-secondary-green transition"
                   >
                    {style}
                   </button>
               ))}
            </div>
          </div>
        );
      }
    if (step === 4) {
        return (
            <div className="text-center space-y-6 animate-fadeIn py-10">
                <div className="w-20 h-20 bg-secondary-green rounded-full flex items-center justify-center mx-auto text-white">
                    <CheckCircle className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-primary">Profile Ready!</h2>
                <p className="text-gray-600">
                    We've identified you as a <span className="font-bold text-secondary-teal">{formData.learningStyle || 'Visual'} Learner</span>. 
                    <br/>We've set your difficulty to <strong>Standard</strong>.
                </p>
                <Button fullWidth onClick={() => onComplete('student', formData)}>Enter Student Portal</Button>
            </div>
        )
    }
  };

  // --- Teacher Signup Logic ---
  const handleTeacherStep = () => {
      if (step === 1) {
          return (
            <div className="space-y-4 animate-fadeIn">
                <h2 className="text-2xl font-bold text-primary">Teacher Verification</h2>
                <input className="w-full p-3 border rounded-lg" placeholder="Full Name" onChange={e => setFormData({...formData, name: e.target.value})} />
                <input className="w-full p-3 border rounded-lg" placeholder="Subject Specialization" />
                <input className="w-full p-3 border rounded-lg" placeholder="Years of Experience" type="number" />
                <Button fullWidth onClick={() => setStep(2)} variant="primary">Next: Teaching Philosophy</Button>
            </div>
          )
      }
      if (step === 2) {
          return (
            <div className="space-y-6 animate-fadeIn">
                <h2 className="text-xl font-bold text-primary">Your Teaching Style</h2>
                <p className="text-sm text-gray-500">This helps our AI Co-Teacher adapt to you.</p>
                <div className="space-y-3">
                    {['Concept-first', 'Activity-based', 'Example-driven', 'Hybrid'].map(style => (
                        <button key={style} onClick={() => setStep(3)} className="w-full p-3 border rounded-lg hover:bg-primary hover:text-white transition">{style}</button>
                    ))}
                </div>
            </div>
          )
      }
      if (step === 3) {
        return (
            <div className="text-center space-y-6 animate-fadeIn py-10">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto text-white">
                    <Brain className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-primary">Welcome Aboard</h2>
                <p className="text-gray-600">
                    Your AI Co-Teacher is ready to assist with lesson planning and emotional monitoring.
                </p>
                <Button fullWidth onClick={() => onComplete('teacher', formData)}>Enter Teacher Dashboard</Button>
            </div>
        )
      }
  }

  return (
    <div className="min-h-screen bg-neutral-bg flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl">
        <button onClick={onBack} className="text-gray-400 hover:text-gray-600 mb-4 flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Back
        </button>
        {role === 'student' ? handleStudentStep() : handleTeacherStep()}
      </div>
    </div>
  );
};