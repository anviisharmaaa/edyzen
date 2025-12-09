export type UserRole = 'student' | 'teacher' | null;

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface Student extends User {
  role: 'student';
  grade: string;
  learningStyle?: 'Visual' | 'Reading' | 'Interactive' | 'Gamified';
  mood?: MoodType;
  streak: number;
  points: number;
}

export interface Teacher extends User {
  role: 'teacher';
  subject: string;
  experience: number;
}

export type MoodType = 'Happy' | 'Calm' | 'Anxious' | 'Tired' | 'Stressed' | 'Excited' | null;

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum AppView {
  LANDING = 'LANDING',
  LOGIN = 'LOGIN',
  SIGNUP_STUDENT = 'SIGNUP_STUDENT',
  SIGNUP_TEACHER = 'SIGNUP_TEACHER',
  ASSESSMENT = 'ASSESSMENT',
  STUDENT_DASHBOARD = 'STUDENT_DASHBOARD',
  TEACHER_DASHBOARD = 'TEACHER_DASHBOARD',
}