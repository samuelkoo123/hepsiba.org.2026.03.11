import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, User, Bot, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { Message } from '../types';

export default function AIMentor() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: '안녕하세요! 헵시바 선교회 AI 멘토입니다. 신앙과 삶, 성경과 신학, 말씀과 기도, 예배와 찬양, 전도와 선교에 대해 궁금한 점이 있으신가요? 무엇이든 물어보세요.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const topics = ['신앙과 삶', '성경과 신학', '말씀과 기도', '예배와 찬양', '전도와 선교'];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: `당신은 '헵시바 선교회'의 AI 멘토입니다. 
          따뜻하고 사랑이 넘치는 기독교적 관점에서 답변해 주세요. 
          주요 주제는 신앙과 삶, 성경과 신학, 말씀과 기도, 예배와 찬양, 전도와 선교입니다. 
          성경 구절을 인용하여 위로와 격려를 전해 주세요. 
          답변은 정중하고 친절한 한국어로 작성해 주세요.`,
        }
      });

      const aiText = response.text || '죄송합니다. 답변을 생성하는 중에 오류가 발생했습니다.';
      setMessages(prev => [...prev, { role: 'model', text: aiText }]);
    } catch (error) {
      console.error('AI Mentor Error:', error);
      setMessages(prev => [...prev, { role: 'model', text: '죄송합니다. 연결에 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-mentor" className="py-24 bg-warm-bg">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warm-accent/10 text-warm-accent text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            AI 멘토링 서비스
          </div>
          <h2 className="text-4xl font-serif font-bold mb-4">AI 멘토와 대화하기</h2>
          <p className="text-warm-text/60">신앙의 고민과 궁금증을 함께 나누어 보세요.</p>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-xl border border-warm-accent/5 overflow-hidden flex flex-col h-[600px]">
          {/* Chat Header */}
          <div className="px-8 py-6 border-b border-warm-accent/5 bg-warm-bg/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-warm-accent flex items-center justify-center text-white">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold">헵시바 AI 멘토</h3>
                <p className="text-xs text-green-600 font-medium">온라인</p>
              </div>
            </div>
            <div className="hidden sm:flex gap-2">
              {topics.map(topic => (
                <button 
                  key={topic}
                  onClick={() => setInput(prev => prev + topic + ' ')}
                  className="text-[10px] px-2 py-1 rounded-full bg-warm-accent/5 text-warm-accent/70 hover:bg-warm-accent/10 transition-colors"
                >
                  #{topic}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Messages */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-8 space-y-6 scroll-smooth"
          >
            <AnimatePresence initial={false}>
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-warm-accent/10 text-warm-accent' : 'bg-warm-accent text-white'}`}>
                      {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                    </div>
                    <div className={`px-5 py-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-warm-accent text-white rounded-tr-none' : 'bg-warm-bg text-warm-text rounded-tl-none'}`}>
                      {msg.text}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {isLoading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                <div className="flex gap-3 items-center text-warm-text/40 text-xs">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  AI 멘토가 생각 중입니다...
                </div>
              </motion.div>
            )}
          </div>

          {/* Chat Input */}
          <div className="p-6 border-t border-warm-accent/5 bg-warm-bg/10">
            <div className="relative">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="질문을 입력해 주세요..."
                className="w-full pl-6 pr-14 py-4 rounded-2xl bg-white border border-warm-accent/10 focus:outline-none focus:ring-2 focus:ring-warm-accent/20 transition-all"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-warm-accent text-white flex items-center justify-center hover:bg-warm-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
