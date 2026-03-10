import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=2070" 
          alt="Young people praising God"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h2 className="text-white/90 text-xl md:text-2xl font-serif mb-4 drop-shadow-sm">
            하나님의 기쁨! 헵시바 선교회
          </h2>
          <h1 className="text-white text-5xl md:text-6xl font-serif font-bold leading-tight mb-12 drop-shadow-md">
            Hephzibah Mission
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="bg-white/10 backdrop-blur-md border border-white/20 p-10 rounded-[3rem] shadow-2xl"
        >
          <p className="text-white text-2xl md:text-4xl font-serif font-bold leading-relaxed drop-shadow-sm">
            "예수께서 이르시되 할 수 있거든이 무슨 말이냐 믿는 자에게는 능히 하지 못할 일이 없느니라 하시니"
          </p>
          <p className="text-white/80 mt-6 font-sans font-medium uppercase tracking-[0.3em] text-sm md:text-base">
            마가복음 9:23
          </p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-[1px] h-12 bg-white/30 mx-auto" />
      </motion.div>
    </section>
  );
}
