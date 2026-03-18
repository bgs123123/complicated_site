/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Twitter, Linkedin, Instagram, Facebook, Menu, X } from "lucide-react";
import { useState } from "react";
import { BackgroundPaths } from "@/src/components/ui/background-paths";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 border-2 border-black flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="font-bold text-xl relative z-10 group-hover:text-white transition-colors duration-300">AI</span>
            </div>
            <div className="leading-tight">
              <h1 className="font-bold text-sm tracking-tighter uppercase">AI Educators</h1>
              <p className="text-xs font-medium opacity-60 uppercase tracking-widest">Community</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-12">
            <a href="#" className="font-medium text-sm relative group">
              Home
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-black scale-x-100 origin-left transition-transform" />
            </a>
            <a href="#" className="font-medium text-sm opacity-60 hover:opacity-100 transition-opacity relative group">
              Resources
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-black scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
            </a>
            <a href="#" className="font-medium text-sm opacity-60 hover:opacity-100 transition-opacity relative group">
              Forum
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-black scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-[88px] left-0 w-full z-40 bg-white border-b border-black px-6 py-8 flex flex-col gap-6"
        >
          <a href="#" className="font-bold text-2xl">Home</a>
          <a href="#" className="font-bold text-2xl opacity-40">Resources</a>
          <a href="#" className="font-bold text-2xl opacity-40">Forum</a>
        </motion.div>
      )}

      {/* Hero Section with BackgroundPaths */}
      <section className="relative">
        <BackgroundPaths title="Empowering AI Educators" />
      </section>

      <main className="max-w-7xl mx-auto px-6 py-24">
        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-2xl md:text-4xl font-medium opacity-80 max-w-3xl leading-tight mb-16"
            >
              A collaborative platform for educators to share knowledge, resources, and innovate in artificial intelligence education.
            </motion.p>

            {/* Featured Image Section */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[16/9] overflow-hidden bg-gray-100 mb-16 grayscale hover:grayscale-0 transition-all duration-700 cursor-crosshair group"
            >
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
                alt="Geometric Architecture"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 pointer-events-none border-[20px] border-white/10" />
            </motion.div>
          </div>

          {/* Socials & Meta */}
          <div className="lg:col-span-4 flex flex-col gap-12 lg:items-end h-full justify-between py-4">
            <div className="flex gap-4">
              {[Twitter, Linkedin, Instagram, Facebook].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 rounded-full border border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
            
            <div className="text-right hidden lg:block">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-40 mb-2">Established</p>
              <p className="font-bold text-lg">MMXXVI</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Decoration */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-black z-50" />
    </div>
  );
}
