import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Avatar } from '../components/ui/Avatar';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Bot, Send, Sparkles, AlertCircle, Heart } from 'lucide-react';

export const AIAssistant: React.FC = () => {
  const { chatMessages, sendChatMessage } = useApp();
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat container
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    sendChatMessage(inputText);
    setInputText('');
    setIsTyping(true);

    // Turn off typing indicator after mock response delay
    setTimeout(() => {
      setIsTyping(false);
    }, 1000);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputText(suggestion);
  };

  const suggestions = [
    { text: 'Side effects of Lisinopril?', icon: AlertCircle, color: 'text-amber-500 bg-amber-50 border-amber-100' },
    { text: 'How should I take Vitamin D3?', icon: Sparkles, color: 'text-emerald-500 bg-emerald-50 border-emerald-100' },
    { text: 'Can I drink grapefruit juice with Simvastatin?', icon: AlertCircle, color: 'text-rose-500 bg-rose-50 border-rose-100' },
    { text: 'How is my adherence streak looking?', icon: Heart, color: 'text-blue-500 bg-blue-50 border-blue-100' }
  ];

  return (
    <div className="flex flex-col gap-6 py-2 select-none h-[calc(100vh-8.5rem)] md:h-[calc(100vh-6.5rem)]">
      
      {/* Header */}
      <div className="flex flex-col gap-1.5 text-left shrink-0">
        <Breadcrumb items={[{ label: 'AI Assistant' }]} />
        <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight leading-none mt-1">AI Health Assistant</h1>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-6 min-h-0">
        
        {/* Chat Interface Box */}
        <Card className="flex-1 flex flex-col min-h-0 bg-white shadow-md">
          {/* Top banner */}
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/50 flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-indigo-500 text-white flex items-center justify-center shadow-xs shrink-0">
              <Bot className="w-5.5 h-5.5" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-bold text-slate-800 dark:text-white text-sm md:text-base leading-none">Minder Bot</span>
              <span className="text-[10px] text-emerald-500 font-extrabold uppercase mt-1 tracking-wider">AI Companion Online</span>
            </div>
          </div>

          {/* Messages window */}
          <div className="flex-1 p-5 overflow-y-auto min-h-0 bg-slate-50/30 flex flex-col gap-4">
            {chatMessages.map(msg => {
              const isAI = msg.sender === 'ai';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 max-w-[85%] md:max-w-[70%] text-left ${
                    isAI ? 'self-start' : 'self-end flex-row-reverse text-right'
                  }`}
                >
                  <Avatar
                    name={isAI ? 'Minder Bot' : 'Alex Miller'}
                    size="sm"
                    className="shrink-0"
                  />
                  <div className="flex flex-col gap-1">
                    <div
                      className={`p-3.5 rounded-2xl text-xs md:text-sm leading-relaxed border ${
                        isAI
                          ? 'bg-white border-slate-200 text-slate-700 rounded-tl-xs'
                          : 'bg-primary border-primary text-white rounded-tr-xs'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[9px] text-slate-400 font-semibold px-1">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Bouncing Typing indicator */}
            {isTyping && (
              <div className="flex gap-3 self-start max-w-[70%] text-left">
                <Avatar name="Minder Bot" size="sm" className="shrink-0" />
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200 rounded-tl-xs flex items-center justify-center gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>

          {/* Chat input box */}
          <form onSubmit={handleSend} className="p-4 border-t border-slate-100 dark:border-slate-800/80 bg-white flex gap-2 shrink-0">
            <input
              type="text"
              placeholder="Ask anything about your medications..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-800 text-xs md:text-sm placeholder-slate-400"
            />
            <Button type="submit" variant="primary" className="py-2.5 font-bold shrink-0 px-4 rounded-xl">
              <Send className="w-4.5 h-4.5" />
            </Button>
          </form>
        </Card>

        {/* Right Suggestion Sidebar */}
        <Card className="w-full md:w-80 shrink-0 flex flex-col shadow-md">
          <CardHeader>
            <CardTitle>AI Quick Actions</CardTitle>
            <CardDescription>Click any query cards to ask Minder Bot instantly</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-left">
            {suggestions.map(s => {
              const Icon = s.icon;
              return (
                <button
                  key={s.text}
                  type="button"
                  onClick={() => handleSuggestionClick(s.text)}
                  className="p-3 border border-slate-200 hover:border-primary rounded-xl text-left bg-slate-50/50 hover:bg-slate-50 transition-all cursor-pointer flex gap-3 text-xs font-semibold text-slate-700 leading-normal"
                >
                  <div className={`p-2 rounded-lg border shrink-0 ${s.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span>{s.text}</span>
                </button>
              );
            })}
          </CardContent>
        </Card>

      </div>

    </div>
  );
};
