

import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { Message } from '../types';
import ai from '../services/geminiService';
import type { Chat } from '@google/genai';
import SendIcon from './icons/SendIcon';
import MicrophoneIcon from './icons/MicrophoneIcon';
import { TOKEN_COST_PER_MESSAGE, DAILY_TOKEN_ALLOWANCE } from '../constants';
import AnimatedLogo from './AnimatedLogo';
import TypingIndicator from './TypingIndicator';

// Fix: Add type definitions for the Web Speech API to resolve compilation errors.
// These interfaces are necessary because the Web Speech API is not yet a
// standard part of TypeScript's DOM library typings.
interface SpeechRecognitionAlternative {
  readonly transcript: string;
  readonly confidence: number;
}
interface SpeechRecognitionResult {
  readonly isFinal: boolean;
  readonly length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
}
interface SpeechRecognitionResultList {
  readonly length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}
interface SpeechRecognitionEvent extends Event {
  readonly results: SpeechRecognitionResultList;
}
interface SpeechRecognitionErrorEvent extends Event {
  readonly error: string;
}
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  lang: string;
  interimResults: boolean;
  onstart: ((this: SpeechRecognition, ev: Event) => any) | null;
  onresult: ((this: SpeechRecognition, ev: SpeechRecognitionEvent) => any) | null;
  onerror: ((this: SpeechRecognition, ev: SpeechRecognitionErrorEvent) => any) | null;
  onend: ((this: SpeechRecognition, ev: Event) => any) | null;
  start(): void;
  stop(): void;
}

declare global {
  interface Window {
    SpeechRecognition: { new (): SpeechRecognition };
    webkitSpeechRecognition: { new (): SpeechRecognition };
  }
}

interface ChatViewProps {
  themeClasses: { card: string; accent: string; accentGlow: string; button: string; userBubble: string; };
  tokens: number;
  onMessageSent: (message: string) => void;
}

const WelcomeScreen: React.FC<{ onPromptClick: (prompt: string) => void, themeClasses: { card: string, accent: string } }> = ({ onPromptClick, themeClasses }) => {
  const prompts = [
    "Plan a trip to the Swiss Alps",
    "Explain quantum computing in simple terms",
    "Write a short story about a futuristic city",
    "What are some healthy dinner recipes?",
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full p-4 text-center">
      <div className="flex flex-col items-center mb-12">
        <AnimatedLogo size="medium" />
        <p className={`text-md font-bold mt-6 ${themeClasses.accent}`}>Your Personal Assistant</p>
      </div>

      <div className="grid grid-cols-2 gap-3 w-full max-w-md">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            onClick={() => onPromptClick(prompt)}
            className={`p-4 rounded-xl text-left font-bold transition-transform transform hover:scale-105 ${themeClasses.card}`}
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
};

const ChatMessage: React.FC<{ message: Message, themeClasses: { card: string, userBubble: string } }> = React.memo(({ message, themeClasses }) => {
  const isUser = message.role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`max-w-md p-4 rounded-2xl ${
          isUser
            ? `${themeClasses.userBubble} rounded-br-none`
            : `${themeClasses.card} rounded-bl-none`
        }`}
      >
        <p className="font-bold whitespace-pre-wrap">{message.text}</p>
      </div>
    </div>
  );
});

const ChatView: React.FC<ChatViewProps> = ({ themeClasses, tokens, onMessageSent }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chat, setChat] = useState<Chat | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [isSpeechRecognitionSupported, setIsSpeechRecognitionSupported] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const hasEnoughTokens = tokens >= TOKEN_COST_PER_MESSAGE;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      setIsSpeechRecognitionSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = 'en-US';
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };
      
      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const handleSendMessage = useCallback(async () => {
    if (input.trim() === '' || isLoading || !hasEnoughTokens) return;

    onMessageSent(input);
    
    const userMessage: Message = { role: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const currentChat = chat || ai.chats.create({ model: 'gemini-2.5-flash' });
      if (!chat) setChat(currentChat);

      const stream = await currentChat.sendMessageStream({ message: input });
      
      let modelResponse = '';
      for await (const chunk of stream) {
        modelResponse += chunk.text;
        setMessages((prev) => {
            const lastMessage = prev[prev.length - 1];
            if (lastMessage.role === 'user') {
                return [...prev, { role: 'model', text: modelResponse }];
            } else {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1] = { ...lastMessage, text: modelResponse };
                return newMessages;
            }
        });
      }
    } catch (error) {
      console.error(error);
      setMessages((prev) => {
        const lastMessage = prev[prev.length - 1];
        if (lastMessage.role === 'model') {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1].text = 'Sorry, something went wrong.';
            return newMessages;
        }
        return [...prev, { role: 'model', text: 'Sorry, something went wrong.' }];
      });
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, chat, hasEnoughTokens, onMessageSent]);

  const handlePromptClick = (prompt: string) => {
    setInput(prompt);
  };

  const handleVoiceInput = useCallback(() => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  }, [isListening]);
  
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex-grow overflow-y-auto p-4 md:p-6">
        {messages.length === 0 ? (
          <WelcomeScreen onPromptClick={handlePromptClick} themeClasses={themeClasses} />
        ) : (
          <div>
            {messages.map((msg, index) => (
              <ChatMessage key={index} message={msg} themeClasses={themeClasses}/>
            ))}
            {isLoading && messages.length > 0 && messages[messages.length-1].role === 'user' && (
              <TypingIndicator themeClasses={themeClasses} />
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>
      <div className="p-4 bg-black/10 backdrop-blur-sm">
        <div className="text-center text-xs text-gray-400 font-bold mb-2 max-w-2xl mx-auto">
          Tokens: {tokens} / {DAILY_TOKEN_ALLOWANCE} (-{TOKEN_COST_PER_MESSAGE}/msg)
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2 max-w-2xl mx-auto"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={hasEnoughTokens ? "Message Dax AI..." : "You're out of tokens for today."}
            disabled={!hasEnoughTokens}
            className="flex-grow bg-black/20 text-white placeholder-gray-400 px-5 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent focus:ring-white/50 font-bold transition-shadow disabled:cursor-not-allowed border border-white/10"
          />
          {isSpeechRecognitionSupported && (
             <button
                type="button"
                onClick={handleVoiceInput}
                disabled={!hasEnoughTokens}
                className={`w-12 h-12 flex-shrink-0 rounded-full flex items-center justify-center transition-all duration-300
                ${!hasEnoughTokens ? 'bg-gray-600 cursor-not-allowed' : isListening ? 'bg-red-500 animate-pulse-red' : `${themeClasses.button} hover:scale-110`}
                `}
              >
                <MicrophoneIcon className="w-6 h-6" />
              </button>
          )}
          <button
            type="submit"
            disabled={isLoading || !input.trim() || !hasEnoughTokens}
            className={`w-12 h-12 flex-shrink-0 rounded-full flex items-center justify-center transition-all duration-300 transform
            ${(isLoading || !input.trim() || !hasEnoughTokens) ? 'bg-gray-600 cursor-not-allowed' : `${themeClasses.button} hover:scale-110 shadow-lg ${themeClasses.accentGlow}`}
            `}
          >
            <SendIcon className="w-6 h-6" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatView;
