'use client';

import { useState, useEffect } from 'react';
import { Mic, MicOff } from 'lucide-react';

interface VoiceInputProps {
  onTranscript: (text: string) => void;
}

export default function VoiceInput({ onTranscript }: VoiceInputProps) {
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      
      if (SpeechRecognition) {
        const recog = new SpeechRecognition();
        recog.continuous = false;
        recog.interimResults = false;
        recog.lang = 'en-US'; // Default language, can adapt in future

        recog.onstart = () => {
          setIsListening(true);
        };

        recog.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          if (transcript) {
            onTranscript(transcript);
          }
          setIsListening(false);
        };

        recog.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);
        };

        recog.onend = () => {
          setIsListening(false);
        };

        setRecognition(recog);
        setSupported(true);
      }
    }
  }, [onTranscript]);

  const toggleListening = () => {
    if (!recognition) return;
    if (isListening) {
      recognition.stop();
    } else {
      try {
        recognition.start();
      } catch (err) {
        console.error('Could not start recognition:', err);
      }
    }
  };

  if (!supported) {
    return (
      <button
        disabled
        className="p-2 text-muted-foreground/30 bg-secondary/20 rounded-lg cursor-not-allowed"
        title="Voice input not supported in this browser"
      >
        <MicOff className="h-5 w-5" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleListening}
      className={`p-2.5 rounded-lg border transition-all duration-200 ${
        isListening
          ? 'bg-red-500/20 text-red-400 border-red-500/40 animate-pulse'
          : 'bg-secondary hover:bg-secondary/80 text-foreground border-border hover:border-muted'
      }`}
      title={isListening ? 'Listening... Click to stop' : 'Start voice input'}
    >
      <Mic className="h-5 w-5" />
    </button>
  );
}
