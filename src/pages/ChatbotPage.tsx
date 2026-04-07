import { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

// Expanded knowledge base
const botResponses: Record<string, string> = {
  "hello": "Hello! I'm EduBot 🚀 How can I help you today?",
  "hi": "Hi there! What would you like to learn today?",
  "child rights": "Child rights include education, safety, healthcare, freedom of expression, and protection from harm.",
  "math": "Math builds logical thinking. Ask me something like 5 + 3.",
  "science": "Science explains the world. Ask me about space, energy, or biology.",
  "games": "Games make learning fun! Try quizzes and puzzles.",
  "education": "Education helps you grow and succeed.",
  "default": "I can help with math, science, and basic questions. Try asking something specific.",
};

// SMART RESPONSE ENGINE (with math)
const getBotResponse = (userMessage: string): string => {
  const cleaned = userMessage.toLowerCase().replace(/[^0-9+\-*/.\s]/g, '');

  // --- BASIC MATH ---
  try {
    if (/^[0-9+\-*/.\s]+$/.test(cleaned) && /[+\-*/]/.test(cleaned)) {
      // eslint-disable-next-line no-eval
      const result = eval(cleaned);
      return `The answer is ${result}`;
    }
  } catch {}

  const words = userMessage
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/);

  const sortedEntries = Object.entries(botResponses).sort(
    (a, b) => b[0].length - a[0].length
  );

  for (const [key, response] of sortedEntries) {
    if (key === 'default') continue;

    const keyWords = key.split(' ');
    if (keyWords.every(k => words.includes(k))) {
      return response;
    }
  }

  if (words.includes('what')) return "Good question. Be more specific.";
  if (words.includes('how')) return "Let’s break it down step by step.";

  return botResponses.default;
};

export function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('chat_history');
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      setMessages([
        {
          id: Date.now(),
          text: "Hello! I'm EduBot. Ask me anything.",
          sender: 'bot',
          timestamp: new Date(),
        },
      ]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('chat_history', JSON.stringify(messages));
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setTyping(true);

    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now(),
        text: getBotResponse(userMessage.text),
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
      setTyping(false);
    }, 600);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl border">

        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex items-center gap-3">
          <MessageCircle />
          <h2 className="font-bold text-lg">EduBot AI</h2>
        </div>

        {/* Messages */}
        <div className="h-[500px] overflow-y-auto p-4 space-y-4">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`p-3 rounded-xl max-w-xs ${msg.sender === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-900 border'}`}>
                <p>{msg.text}</p>
                <span className="text-xs opacity-60">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}

          {typing && <div className="text-sm text-gray-500">EduBot is typing...</div>}

          

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Buttons (Bottom) */}
        {messages.length <= 1 && (
          <div className="px-4 pb-2">
            <div className="grid grid-cols-2 gap-2">
              {[
                'Child Rights',
                'Math',
                'Science',
                'Education'
              ].map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setInputMessage(item);
                    setTimeout(() => handleSendMessage(), 100);
                  }}
                  className="bg-blue-50 hover:bg-blue-100 text-blue-700 p-2 rounded text-sm font-medium"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-gray-200 flex gap-2">
          <input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Ask anything..."
            className="flex-1 p-2 rounded bg-gray-100 border border-gray-300 outline-none"
          />

          <button
            onClick={handleSendMessage}
            className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
