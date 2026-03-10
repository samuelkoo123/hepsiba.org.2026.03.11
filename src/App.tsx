/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Ministry from './components/Ministry';
import AIMentor from './components/AIMentor';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen selection:bg-warm-accent/20 selection:text-warm-accent"
      >
        <Navbar />
        <main>
          <Hero />
          <About />
          <Ministry />
          <AIMentor />
        </main>
        <Footer />
      </motion.div>
    </AnimatePresence>
  );
}

