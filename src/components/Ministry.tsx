import { motion } from 'motion/react';
import { Music, Flame, HeartPulse, Utensils } from 'lucide-react';

export default function Ministry() {
  const ministries = [
    {
      title: '전도와 선교 사역',
      icon: Music,
      description: '찬양 버스킹과 작은 음악회',
      details: '작은 음악회는 보은늘사랑교회에서 년 1회 진행합니다.',
      color: 'bg-blue-50'
    },
    {
      title: '기도 사역',
      icon: Flame,
      description: '성령의 불과 기름부음이 임하는 뜨거운 현장',
      details: '기도 사역은 모든 모임 중에 있습니다.',
      color: 'bg-orange-50'
    },
    {
      title: '치유와 회복 사역',
      icon: HeartPulse,
      description: '금요성령치유집회',
      details: '예수사랑교회에서 매주 금요일에 집회가 있습니다.',
      color: 'bg-red-50'
    },
    {
      title: '구제 사역',
      icon: Utensils,
      description: '사랑의 식사',
      details: '이웃과 함께 따뜻한 사랑의 식사를 나눕니다.',
      color: 'bg-green-50'
    }
  ];

  return (
    <section id="ministry" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-5xl font-serif font-bold mb-6">선교회 사역</h2>
          <div className="w-32 h-1.5 bg-warm-accent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ministries.map((m, index) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className={`h-full p-8 rounded-[2rem] border border-warm-accent/5 transition-all duration-300 group-hover:-translate-y-2 ${m.color}`}>
                <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm mb-8">
                  <m.icon className="w-7 h-7 text-warm-accent" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4">{m.title}</h3>
                <p className="font-medium text-warm-accent mb-4">{m.description}</p>
                <p className="text-sm text-warm-text/60 leading-relaxed">{m.details}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
