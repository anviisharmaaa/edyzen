import React, { useState, useRef, useEffect } from 'react';
import { Send, User as UserIcon, Bot } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

interface ChatInterfaceProps {
  userRole: 'student' | 'teacher';
  userName: string;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ userRole, userName }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: userRole === 'student' 
        ? `Hi ${userName}! I'm your emotional support buddy. How are you feeling right now?`
        : `Hello ${userName}. I'm your AI Co-Teacher. How can I assist with your lesson planning or analysis today?`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const responseText = await sendMessageToGemini(messages, input, userRole);
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Colors based on role
  const bubbleColorUser = userRole === 'student' ? 'bg-primary-light text-primary' : 'bg-primary text-white';
  const bubbleColorBot = 'bg-secondary-teal text-white';

  return (
    <div className="flex flex-col h-[500px] w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      {/* Header */}
      <div className={`p-4 ${userRole === 'student' ? 'bg-secondary-teal' : 'bg-primary'} text-white flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <Bot className="w-6 h-6" />
          <h3 className="font-bold">{userRole === 'student' ? 'Edyzen Companion' : 'AI Co-Teacher'}</h3>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-neutral-bg">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'user' 
                ? `${bubbleColorUser} rounded-br-none` 
                : `${bubbleColorBot} rounded-bl-none`
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-200 text-gray-500 p-3 rounded-2xl rounded-bl-none text-xs animate-pulse">
              Thinking...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-gray-100 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={userRole === 'student' ? "Type how you feel..." : "Ask for a quiz, lesson plan..."}
          className="flex-1 px-4 py-2 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary-teal text-sm"
        />
        <button 
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className={`p-2 rounded-full ${userRole === 'student' ? 'bg-secondary-teal hover:bg-teal-500' : 'bg-primary hover:bg-primary-DEFAULT'} text-white disabled:opacity-50 transition-colors`}
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};