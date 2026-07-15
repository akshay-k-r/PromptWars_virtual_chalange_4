'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { useAppStore } from '../../lib/store';
import { MOCK_STADIUMS } from '../../lib/mock-db';
import VoiceInput from '../../components/voice-input';
import { 
  Trash2, 
  Send, 
  Bot, 
  User, 
  ArrowRight,
  HelpCircle,
  Clock
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AppLanguage } from '../../types';

interface PartialMessage {
  content?: string;
  parts?: Array<{ type: string; text?: string; [key: string]: unknown }>;
}

// Helper to safely extract text content from UIMessage parts in AI SDK v7
const getMessageText = (message: PartialMessage): string => {
  if (message.content) return message.content;
  if (Array.isArray(message.parts)) {
    return message.parts
      .filter((p) => p.type === 'text' && typeof p.text === 'string')
      .map((p) => p.text as string)
      .join('\n');
  }
  return '';
};

export default function ChatPage() {
  const { 
    userRole, 
    language, 
    setLanguage, 
    selectedStadiumId, 
    messages: storeMessages, 
    addMessage, 
    clearChat 
  } = useAppStore();

  const currentStadium = MOCK_STADIUMS.find(s => s.id === selectedStadiumId) || MOCK_STADIUMS[0];

  const chatContainerRef = useRef<HTMLDivElement>(null);

  const [input, setInput] = useState('');

  // Initialize Vercel AI SDK hook
  const { 
    messages, 
    sendMessage,
    status,
    setMessages 
  } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/chat',
      body: {
        role: userRole,
        language,
        stadiumId: selectedStadiumId,
      },
    }),
    onFinish: (message) => {
      // Sync assistants response back to Zustand store
      addMessage('assistant', getMessageText(message.message));
    }
  });

  const isLoading = status === 'submitted' || status === 'streaming';

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  // Load chat messages from Zustand store on mount
  useEffect(() => {
    if (storeMessages.length > 0) {
      setMessages(
        storeMessages.map(m => ({
          id: m.id,
          role: m.sender === 'assistant' ? 'assistant' : m.sender === 'system' ? 'system' : 'user',
          parts: [{ type: 'text', text: m.content }]
        }))
      );
    } else {
      setMessages([]);
    }
  }, [storeMessages, setMessages]);

  const handleVoiceTranscript = (text: string) => {
    setInput(prev => prev + (prev ? ' ' : '') + text);
  };

  const handleQuickQuestion = (question: string) => {
    setInput(question);
  };

  const handleClear = () => {
    clearChat();
    setMessages([]);
  };

  // Quick suggestions based on role
  const suggestions = userRole === 'staff' || userRole === 'volunteer'
    ? [
        { label: '🚨 Draft Crowd Alert', q: `Draft a crowd congestion alert for Verizon Gate (Gate B) due to density surges.` },
        { label: '📊 Hotspot Overview', q: `What are the current crowd density hotspots in ${currentStadium.name} and statuses?` },
        { label: '🏃 Volunteer Route', q: `Suggest a route and instructions for volunteers moving from Gate A to South Concourse Food Court.` }
      ]
    : [
        { label: '🗺️ Route to Section 112', q: `Suggest the best route from MetLife Gate (Gate A) to Section 112.` },
        { label: '🚽 Find Restrooms', q: `Where are the nearest restrooms and which sections have lower wait times?` },
        { label: '🌿 Green Travel Tips', q: `Give me personalized eco-friendly transportation recommendations to the stadium.` },
        { label: '♿ Wheelchair Hub', q: `Where is the Wheelchair Rental Hub and is there an accessible pathway to Section 101?` }
      ];

  const languagesList: { code: AppLanguage; name: string; flag: string }[] = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
    { code: 'pt', name: 'Portuguese', flag: '🇧🇷' }
  ];

  return (
    <div className="flex-1 flex flex-col h-full bg-[#080C14]">
      {/* Chat Subheader */}
      <header className="px-4 py-3 bg-[#0F1626]/60 border-b border-border/80 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <h2 className="text-sm font-bold text-foreground">
            PitchAI Co-Pilot: <span className="text-primary font-extrabold">{currentStadium.name}</span>
          </h2>
          <span className="text-[10px] bg-secondary border border-border px-2 py-0.5 rounded-full capitalize text-muted-foreground font-semibold">
            {userRole} Mode
          </span>
        </div>

        {/* Language selector tabs */}
        <div className="flex items-center gap-2.5">
          <div className="flex bg-secondary border border-border rounded-lg p-0.5">
            {languagesList.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`px-2 py-1 text-xs font-bold rounded flex items-center gap-1 transition-all ${
                  language === lang.code
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                title={lang.name}
              >
                <span>{lang.flag}</span>
                <span className="hidden lg:inline">{lang.code.toUpperCase()}</span>
              </button>
            ))}
          </div>

          <button
            onClick={handleClear}
            className="p-2 text-muted-foreground hover:text-red-400 bg-secondary/60 hover:bg-red-500/10 border border-border hover:border-red-500/20 rounded-lg transition-all"
            title="Clear Chat History"
          >
            <Trash2 className="h-4.5 w-4.5" />
          </button>
        </div>
      </header>

      {/* Messages Scroll Area */}
      <div 
        ref={chatContainerRef} 
        className="flex-1 overflow-y-auto px-4 py-5 space-y-4 scroll-smooth"
      >
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-6 pt-16">
            <div className="p-4 bg-primary/10 border border-primary/20 rounded-full animate-bounce">
              <Bot className="h-10 w-10 text-primary" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-foreground">Talk to PitchAI</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                I can guide you through matches, stadium facilities, direct transit points, and accessibility paths using real-time information.
              </p>
            </div>

            {/* suggestion prompts */}
            <div className="w-full flex flex-col gap-2 pt-2 text-left">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-1 flex items-center gap-1">
                <HelpCircle className="h-3.5 w-3.5" /> Quick Suggestions
              </span>
              <div className="grid grid-cols-1 gap-2">
                {suggestions.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickQuestion(s.q)}
                    className="p-3 bg-secondary/30 hover:bg-secondary border border-border/80 hover:border-muted rounded-xl text-left text-xs font-medium text-foreground transition-all flex items-center justify-between group"
                  >
                    <span>{s.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          messages.map((message) => {
            const isAI = message.role === 'assistant';

            return (
              <div
                key={message.id}
                className={`flex gap-3.5 max-w-3xl ${
                  isAI ? 'mr-auto' : 'ml-auto flex-row-reverse'
                }`}
              >
                {/* Avatar Icon */}
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border ${
                    isAI
                      ? 'bg-primary/10 border-primary/20 text-primary'
                      : 'bg-blue-500/10 border-blue-500/20 text-blue-400'
                  }`}
                >
                  {isAI ? <Bot className="h-4.5 w-4.5" /> : <User className="h-4.5 w-4.5" />}
                </div>

                {/* Message Bubble */}
                <div className="space-y-1.5 max-w-full">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-muted-foreground">
                      {isAI ? 'PitchAI' : 'You'}
                    </span>
                    <span className="text-[9px] text-muted-foreground/60 flex items-center gap-0.5">
                      <Clock className="h-2.5 w-2.5" />
                      {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div
                    className={`p-3.5 rounded-2xl text-sm leading-relaxed border ${
                      isAI
                        ? 'bg-[#111827]/80 text-foreground border-border/60 rounded-tl-none shadow-md font-sans markdown-chat'
                        : 'bg-primary text-primary-foreground border-primary/30 rounded-tr-none font-medium'
                    }`}
                  >
                    {/* Render message formatting simply */}
                    <div className="whitespace-pre-line break-words">
                      {getMessageText(message)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}

        {/* Loading Bubble */}
        {isLoading && (
          <div className="flex gap-3.5 mr-auto max-w-lg">
            <div className="w-9 h-9 rounded-full flex items-center justify-center border bg-primary/10 border-primary/20 text-primary shrink-0">
              <Bot className="h-4.5 w-4.5" />
            </div>
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-muted-foreground">PitchAI thinking...</span>
              <div className="bg-[#111827]/80 border border-border/60 p-4 rounded-2xl rounded-tl-none flex items-center gap-1.5 shadow-md">
                <span className="w-2.5 h-2.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2.5 h-2.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2.5 h-2.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Tray */}
      <footer className="p-4 bg-[#0F1626]/40 border-t border-border/80">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!input.trim() || isLoading) return;
            // Record users prompt in store
            addMessage('user', input);
            sendMessage({ text: input });
            setInput('');
          }}
          className="flex gap-2 max-w-4xl mx-auto"
        >
          {/* Voice transcription icon */}
          <VoiceInput onTranscript={handleVoiceTranscript} />

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              userRole === 'staff'
                ? `Type coordinator command... (e.g. "Get crowd level")`
                : `Ask PitchAI... (e.g. "How to get to Section 112?")`
            }
            className="flex-1 bg-secondary text-foreground border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary focus:outline-none rounded-lg px-4 text-sm transition-all"
          />

          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-2.5 bg-primary text-[#022c22] hover:bg-primary/95 disabled:bg-muted/40 disabled:text-muted-foreground rounded-lg font-black transition-all shadow-[0_0_12px_rgba(16,185,129,0.15)] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Send className="h-4.5 w-4.5" />
          </button>
        </form>
      </footer>
    </div>
  );
}
