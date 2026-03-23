import { motion } from 'motion/react';

export default function Navbar() {
  const navItems = [
    { name: '소개', href: '#about' },
    { name: '사역', href: '#ministry' },
    { name: 'AI 멘토', href: '#ai-mentor' },
    { name: '재정 관리', href: 'https://cfs.hepsiba.org', external: true },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-warm-accent/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-serif font-bold text-warm-accent"
        >
          헵시바 선교회
        </motion.div>
        <div className="flex gap-8">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="text-sm font-medium hover:text-warm-accent transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
