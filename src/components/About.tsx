import { motion } from 'motion/react';
import { Heart, Music, Flame, Users } from 'lucide-react';

export default function About() {
  const features = [
    { icon: Heart, title: '하나님의 기쁨', description: '하나님의 기쁨이 되는 선교회입니다.' },
    { icon: Users, title: '복음 전파', description: '교회를 세워가며 복음을 전하고 사랑을 실천하며 영혼들을 그리스도께 인도합니다.' },
    { icon: Music, title: '우리의 모임', description: '주님을 향한 뜨거운 찬양과 기쁨과 감사의 예배가 있습니다.' },
    { icon: Flame, title: '기도하는 선교회', description: '기도의 열정을 가지고 모두를 위해 기도하는 선교회입니다.' },
  ];

  return (
    <section id="about" className="py-24 bg-warm-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-5xl md:text-5xl font-serif font-bold text-warm-accent leading-[1.1]">
              하나님의 기쁨이 되는 <br /><br />
              헵시바 선교회
            </h2>
            <p className="text-xl text-warm-text/80 leading-relaxed font-sans font-medium">
              <br />헵시바 선교회는 하나님의 기쁨이 되는 선교회입니다. 
              교회를 세워가며 복음을 전하고 사랑을 실천하며 영혼들을 그리스도께 인도하는 선교회입니다. 
              뜨거운 찬양과 예배와 기도가 있는 선교회입니다.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-warm-accent/5 hover:shadow-md transition-shadow"
              >
                <feature.icon className="w-10 h-10 text-warm-accent mb-6" />
                <h3 className="text-xl font-serif font-bold mb-3">{feature.title}</h3>
                <p className="text-sm text-warm-text/70 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
