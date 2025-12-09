import React from 'react';
import { MoodType } from '../types';

interface MoodSelectorProps {
  onSelect: (mood: MoodType) => void;
  selectedMood: MoodType;
}

const moods: { type: MoodType; emoji: string; color: string }[] = [
  { type: 'Happy', emoji: '😊', color: 'bg-green-100 border-green-400' },
  { type: 'Calm', emoji: '😌', color: 'bg-primary-light border-primary' },
  { type: 'Excited', emoji: '🤩', color: 'bg-accent-yellow border-yellow-500' },
  { type: 'Tired', emoji: '😴', color: 'bg-gray-200 border-gray-400' },
  { type: 'Anxious', emoji: '😰', color: 'bg-orange-100 border-orange-400' },
  { type: 'Stressed', emoji: '😫', color: 'bg-accent-coral border-red-500' },
];

export const MoodSelector: React.FC<MoodSelectorProps> = ({ onSelect, selectedMood }) => {
  return (
    <div className="grid grid-cols-3 gap-3">
      {moods.map((m) => (
        <button
          key={m.type}
          onClick={() => onSelect(m.type)}
          className={`
            flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all
            ${selectedMood === m.type ? `${m.color} scale-105 shadow-md` : 'bg-white border-transparent hover:bg-gray-50'}
          `}
        >
          <span className="text-3xl mb-1">{m.emoji}</span>
          <span className="text-xs font-medium text-neutral-text">{m.type}</span>
        </button>
      ))}
    </div>
  );
};