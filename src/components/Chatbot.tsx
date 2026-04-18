import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, MessageSquare, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ChatMessage } from '../types';

const BOT_KB = [
  { keys: ['report', 'how', 'submit', 'complaint'],
    reply: '📸 To report an issue:\n1. Click "Report Issue" in the menu\n2. Upload a photo of the problem\n3. Add title & description\n4. Pin location on map\n5. Hit Submit! Your report gets a unique ID.' },
  { keys: ['track', 'status', 'progress', 'check'],
    reply: '🔍 Track your complaints:\n• Go to Dashboard after login\n• Each issue shows its current status: Pending (🔴), In Progress (🟠), or Resolved (🟢)' },
  { keys: ['emergency', 'police', 'ambulance', 'fire', 'help'],
    reply: '🚨 Emergency Numbers:\n• Police: 100\n• Ambulance: 108\n• Fire Brigade: 101\n\nGo to Government Contacts page for more.' },
  { keys: ['issue', 'type', 'what', 'categories', 'pothole', 'garbage'],
    reply: '📋 You can report:\n🕳️ Potholes\n🗑️ Garbage Dumps\n💡 Broken Streetlights\n💧 Water Leakage\n⚠️ Manhole Damage\n🚧 Road Damage\nAnd more!' },
  { keys: ['login', 'signup', 'register', 'account', 'create'],
    reply: '👤 Click Login or Sign Up in the top navbar. You need an account to report issues. Demo: user@civic.com / user123' },
  { keys: ['map', 'heatmap', 'location', 'where'],
    reply: '🗺️ Visit the Issue Map page to see all reported issues on an interactive map. Switch to Heatmap to see complaint density areas.' },
  { keys: ['contact', 'municipal', 'government', 'department'],
    reply: '🏛️ Visit the Government Contacts page for:\n• Municipal Corporation contacts\n• Department-wise helplines\n• Official websites' },
  { keys: ['hello', 'hi', 'hey', 'greetings'],
    reply: '👋 Hello! I\'m CivicBot, your civic assistant. Ask me how to report issues, track complaints, or find emergency contacts!' },
  { keys: ['thanks', 'thank', 'bye', 'goodbye'],
    reply: '😊 You\'re welcome! Stay civic-minded. Together we make our city better! 🏙️' }
];

const BOT_DEFAULT = '🤔 I\'m not sure about that. Try asking about: reporting issues, tracking complaints, emergency contacts, or issue categories.';

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', text: "👋 Hi! I'm CivicBot, your civic assistant. How can I help you today?", sender: 'bot', timestamp: new Date().toISOString() }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotReply = (msg: string) => {
    const lower = msg.toLowerCase();
    for (const entry of BOT_KB) {
      if (entry.keys.some(k => lower.includes(k))) {
        return entry.reply;
      }
    }
    return BOT_DEFAULT;
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), text, sender: 'user', timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      const botMsg: ChatMessage = { id: (Date.now() + 1).toString(), text: getBotReply(text), sender: 'bot', timestamp: new Date().toISOString() };
      setMessages(prev => [...prev, botMsg]);
    }, 600);
  };

  const suggestions = [
    'How do I report an issue?',
    'Track my complaint',
    'Emergency contacts',
    'What issues can I report?'
  ];

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-bg shadow-2xl z-[90] hover:scale-110 transition-transform active:scale-95 group"
      >
        {isOpen ? <X size={28} /> : <Bot size={28} />}
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full border-4 border-bg flex items-center justify-center animate-pulse">
          <div className="w-2 h-2 bg-white rounded-full" />
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
            className="fixed bottom-28 right-8 w-[360px] max-w-[calc(100vw-48px)] bg-surface border border-white/10 rounded-3xl shadow-2xl z-[90] overflow-hidden flex flex-col"
          >
            <div className="bg-gradient-to-r from-primary to-accent p-5 flex items-center justify-between text-bg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <Bot size={22} />
                </div>
                <div>
                  <h4 className="font-head font-bold text-lg leading-none">CivicBot</h4>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">AI Assistant — Online</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 p-5 overflow-y-auto max-h-[400px] space-y-4 scrollbar-hide">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${msg.sender === 'user' ? 'bg-primary text-bg font-bold rounded-tr-none shadow-lg shadow-primary/10' : 'bg-card border border-white/5 rounded-tl-none'}`}>
                    {msg.text.split('\n').map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i !== msg.text.split('\n').length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 space-y-4 bg-bg/50">
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(s)}
                    className="px-3 py-1.5 rounded-full bg-primary/5 border border-primary/20 text-primary text-[11px] font-bold hover:bg-primary/10 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend(input)}
                  placeholder="Ask CivicBot anything..."
                  className="flex-1 bg-card border border-white/5 rounded-xl px-4 py-3 text-sm focus:border-primary outline-none transition-all"
                />
                <button
                  onClick={() => handleSend(input)}
                  className="w-12 h-12 bg-primary text-bg rounded-xl flex items-center justify-center hover:shadow-lg shadow-primary/20 transition-all active:scale-90"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
