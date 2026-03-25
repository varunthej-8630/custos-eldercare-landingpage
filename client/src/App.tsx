'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowRight, Shield, Zap, Heart, Brain, BarChart3, Users, CheckCircle, AlertCircle, MessageCircle, Phone, Mail, MapPin, Clock, TrendingUp, Star } from 'lucide-react';

/**
 * CUSTOS AI Elder Care - Premium Dark Neon Website with 3D Illustrations
 * Design System: Dark Neon Theme + 3D Cartoon Illustrations
 * Colors: Cyan (#00d9ff), Lime Green (#00ff00), Dark Navy (#0a0e27)
 * Layout: Hero has left text + right 3D illustration
 * Navbar: Glass-morphism liquid effect (very transparent)
 */

// ===== BLUR TEXT COMPONENT =====

const BlurText = ({ text, delay = 0, glow = false }: { text: string; delay?: number; glow?: boolean }) => {
  const words = text.split(' ');
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: delay * 0.1 },
    }),
  };

  const child = {
    hidden: {
      opacity: 0,
      filter: 'blur(12px)',
      y: 40,
    },
    visible: {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      transition: {
        type: 'spring' as const,
        damping: 12,
        stiffness: 200,
      },
    },
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3em' }}>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3em' }}
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            variants={child}
            className={`inline-block ${glow ? 'neon-glow-strong' : ''}`}
          >
            {word}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
};

// ===== NAVBAR COMPONENT WITH GLASS-MORPHISM =====

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = ['Home', 'Problem', 'Solution', 'Features', 'Stories', 'Contact'];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 font-sans pointer-events-none">
      <motion.nav
        className="w-full max-w-5xl rounded-full backdrop-blur-xl bg-[#050510]/80 border border-white/10 px-6 py-3 flex items-center justify-between shadow-2xl pointer-events-auto"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="flex items-center gap-2 cursor-pointer"
          whileHover={{ scale: 1.05 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="text-lg font-bold text-white tracking-wide">CUSTOS</div>
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <motion.button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="text-[#a0aab5] hover:text-white transition-colors text-sm font-medium tracking-wide"
              whileHover={{ scale: 1.05 }}
            >
              {item}
            </motion.button>
          ))}
        </div>

        <motion.a
          href="https://wa.me/917416636417?text=Hi%20CUSTOS%20AI%2C%20I%20would%20like%20to%20request%20a%20pilot%20for%20our%20facility."
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 rounded-full border border-white/20 bg-[#0a0f1d] px-5 py-2 text-white text-sm font-medium transition-all hover:bg-white/10"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="w-2 h-2 rounded-full bg-[#00D2FF] shadow-[0_0_8px_rgba(0,210,255,0.6)]" />
          Request Pilot
        </motion.a>

        <motion.button
          className="md:hidden pointer-events-auto"
          onClick={() => setIsOpen(!isOpen)}
          whileTap={{ scale: 0.95 }}
        >
          {isOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <Menu className="w-6 h-6 text-white" />
          )}
        </motion.button>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden fixed top-24 left-4 right-4 bg-[#050510]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 pointer-events-auto shadow-2xl z-40"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-white hover:text-[#00D2FF] transition-colors text-lg font-medium text-left"
                  whileHover={{ x: 4 }}
                >
                  {item}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ===== HERO SECTION WITH LEFT TEXT + RIGHT IMAGE =====

const HeroSection = () => {
  return (
    <section id="home" className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#050510] pt-32 pb-20 font-sans">

      {/* Subtle Dot Grid Pattern */}
      <div className="absolute inset-0 bg-[#050510] bg-[radial-gradient(#ffffff33_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />

      {/* Very faint background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-[#00D2FF] opacity-[0.03] blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        {/* LEFT TEXT */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.div
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 mb-8 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="w-2 h-2 rounded-full bg-[#00D2FF] shadow-[0_0_8px_rgba(0,210,255,0.6)] animate-pulse" />
            <span className="text-white text-sm font-medium tracking-wide">Introducing Custos Hub the new feature</span>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white tracking-tight mb-8 leading-[1.1]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          >
            The Future of<br />
            <span className="italic font-light text-[#00D2FF]">Elder Care</span> Safety.
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-[#a0aab5] mb-12 max-w-lg font-normal leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            Intelligent, real-time monitoring. Uncompromising safety. Complete peace of mind for families in India.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            <motion.a
              href="https://wa.me/917416636417?text=Hi%20CUSTOS%20AI%2C%20I%20would%20like%20to%20request%20a%20pilot%20for%20our%20facility."
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-[#050510] font-semibold text-base transition-all hover:bg-gray-200"
              whileTap={{ scale: 0.98 }}
            >
              <span>Request Access</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </motion.a>

            <motion.button
              onClick={() => {
                const element = document.getElementById('problem');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center justify-center gap-3 rounded-full border border-white/20 bg-transparent px-8 py-4 text-white font-medium text-base transition-all hover:bg-white/5"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Shield className="w-4 h-4 text-[#00D2FF]" />
              Learn More
            </motion.button>
          </motion.div>
        </div>

        {/* RIGHT 3D IMMERSION ANIMATION */}
        <motion.div
          className="relative perspective-1000 hidden lg:block"
          initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          {/* Main 3D Container with Floating Animation */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-full max-w-lg mx-auto transform-style-3d shadow-2xl rounded-3xl"
          >
            {/* Immersive glow behind */}
            <div className="absolute inset-0 bg-[#00D2FF] opacity-10 blur-3xl rounded-full scale-110 -z-10" />

            <div className="bg-[#0a0f1d] border border-[#00D2FF]/20 rounded-3xl p-2 relative overflow-hidden group w-full h-[300px] sm:h-[400px]">

              <div className="relative w-full h-full rounded-2xl overflow-hidden">

                {/* IMAGE */}
                <img
                  src="/eldercare.jpeg"
                  alt="AI Fall Detection"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* DARK OVERLAY (cinematic look) */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

                {/* AI STATUS TAG */}
                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-4 py-2 rounded-lg text-white text-sm border border-[#00D2FF]/30">
                  ⚡ AI Guard Active
                </div>

                {/* FALL DETECTED BADGE */}
                <div className="absolute top-4 left-4 bg-red-500/80 backdrop-blur-md px-3 py-1 rounded-lg text-white text-xs animate-pulse">
                  ❤️ Fall Detected
                </div>

              </div>

            </div>

            {/* Floating UI Element 1 */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-8 top-1/4 bg-[#0a0f1d]/90 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-xl z-20"
            >
              <div className="flex items-center gap-3">
                <div className="bg-[#00D2FF]/20 p-2 rounded-full"><Brain className="w-5 h-5 text-[#00D2FF]" /></div>
                <div>
                  <p className="text-white text-xs font-bold uppercase tracking-wider">AI Guard</p>
                  <p className="text-[#00ff00] text-[10px] font-medium">Active • 24/7</p>
                </div>
              </div>
            </motion.div>

            {/* Floating UI Element 2 */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute -left-6 bottom-1/4 bg-[#0a0f1d]/90 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-xl z-20 flex gap-2"
            >
              <span className="relative flex h-3 w-3 mt-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff4e4e] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#ff4e4e]"></span>
              </span>
              <div>
                <p className="text-white text-xs font-bold uppercase tracking-wider">Fall Detection</p>
                <p className="text-[#a0aab5] text-[10px] font-medium">Monitoring...</p>
              </div>
            </motion.div>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// ===== PROBLEM SECTION =====

const ProblemSection = () => {
  return (
    <section id="problem" className="relative w-full py-24 px-6 lg:px-12 bg-[#050510] border-t border-white/5 font-sans">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 tracking-tight">
            The Crisis No One Talks About
          </h2>
          <p className="text-lg text-[#a0aab5] max-w-2xl mx-auto leading-relaxed">
            India's elderly population faces unprecedented challenges. Traditional solutions consistently fall short in delivering safety without sacrificing independence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* LEFT: Problem Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="bg-[#0a0f1d] border border-white/10 rounded-3xl overflow-hidden p-2 shadow-2xl max-w-md mx-auto relative group">
              <div className="absolute inset-0 bg-[#00D2FF]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10 rounded-3xl" />
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663070752302/QMFJBEC9qgkAgxUSjFLXYv/problem-elderly-alone-RSbnPmZRcodyxDkFhExsX8.webp"
                alt="3D Illustration: Elderly Alone"
                className="w-full h-auto max-h-72 object-contain rounded-2xl drop-shadow-2xl"
              />
            </div>
          </motion.div>

          {/* RIGHT: Problem Stats */}
          <motion.div
            className="space-y-6 order-1 lg:order-2"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
          >
            {[
              { number: '153M', label: 'Elderly in India', icon: Users },
              { number: '1 in 4', label: 'Living Alone', icon: Heart },
              { number: '0', label: 'AI Solutions Built for India', icon: Brain },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  className="bg-[#0a0f1d] border border-white/10 rounded-2xl p-6 flex items-center gap-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  whileHover={{ y: -4, borderColor: 'rgba(255,255,255,0.2)' }}
                >
                  <div className="flex-shrink-0 bg-[#00D2FF]/10 p-4 rounded-full">
                    <Icon className="w-8 h-8 text-[#00D2FF]" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-serif font-bold text-white tracking-tight">{stat.number}</h3>
                    <p className="text-[#a0aab5] text-sm md:text-base font-medium uppercase tracking-widest mt-1">{stat.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Night Staffing Crisis', desc: 'Facilities struggle with overnight monitoring and rapid emergency response when seconds matter.' },
            { title: 'Family Anxiety', desc: 'Loved ones worry constantly about their elderly parents\' safety, lacking real-time visibility.' },
            { title: 'Traditional Cameras Fail', desc: 'Passive recording can\'t detect falls, health emergencies, or unusual patterns of behavior.' },
          ].map((problem, i) => (
            <motion.div
              key={i}
              className="bg-[#0a0f1d] border border-white/10 hover:border-white/20 transition-colors duration-300 rounded-2xl p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <AlertCircle className="w-8 h-8 text-[#ff4e4e] mb-6 animate-pulse" />
              <h4 className="text-xl font-bold text-white mb-3 tracking-wide">{problem.title}</h4>
              <p className="text-base text-[#a0aab5] leading-relaxed">{problem.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ===== SOLUTION SECTION =====

const SolutionSection = () => {
  return (
    <section id="solution" className="relative w-full py-24 px-6 lg:px-12 bg-[#050510] border-t border-white/5 font-sans">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 tracking-tight">
            Meet CUSTOS AI
          </h2>
          <p className="text-lg text-[#a0aab5] max-w-2xl mx-auto leading-relaxed">
            Intelligent, proactive monitoring built explicitly for the unique needs of India's elderly care ecosystem. Simple, effective, and always on guard.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* LEFT: Solution Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-[#0a0f1d] border border-white/10 rounded-3xl overflow-hidden p-2 shadow-2xl relative max-w-md mx-auto group">
              <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-transparent to-transparent opacity-80 z-10 pointer-events-none rounded-3xl" />
              <div className="absolute inset-0 bg-[#00D2FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10 rounded-3xl mix-blend-color-dodge" />
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663070752302/QMFJBEC9qgkAgxUSjFLXYv/solution-ai-monitoring-HXFFHufAag5Uvv44Wz6uKA.webp"
                alt="3D Illustration: AI Solution"
                className="w-full h-auto max-h-72 object-contain rounded-2xl drop-shadow-[0_0_15px_rgba(0,210,255,0.2)]"
              />
            </div>
          </motion.div>

          {/* RIGHT: Solution Features */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {[
              { title: 'Instant Fall Detection', desc: 'Predictive vision algorithms detect falls and unusual situations in real-time, instantly notifying caregivers.' },
              { title: 'Friendly Voice Companion', desc: 'Engaging, localized voice support (Telugu, Hindi, English) to provide comfort and reduce feelings of isolation.' },
              { title: 'Intelligent Medication Tracker', desc: 'Automated, fail-proof reminders ensure medications are taken on time, with historical adherence tracking.' },
              { title: 'Complete Family Dashboard', desc: 'An intuitive, ultra-simple interface for family members to see their loved one\'s status at a single glance.' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="flex gap-5 items-start"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex-shrink-0 bg-[#00D2FF]/10 p-2 rounded-full mt-1 border border-[#00D2FF]/20">
                  <CheckCircle className="w-5 h-5 text-[#00D2FF]" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-white mb-2">{feature.title}</h4>
                  <p className="text-[#a0aab5] leading-relaxed text-sm md:text-base">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ===== FEATURES SECTION =====

const FeaturesSection = () => {
  const features = [
    { title: 'Vision Intelligence', desc: 'Next-gen sensors detect falls and severe activity anomalies without compromising privacy. Your loved ones are safe, not watched.', icon: Shield },
    { title: 'Voice Companion', desc: 'Familiar Telugu and Hindi conversational support models alleviate isolation and answer queries with local nuance.', icon: MessageCircle },
    { title: 'Medication Engine', desc: 'Eliminate confusion with proactive verbal reminders and precise ingestion tracking sent directly to your phone.', icon: Heart },
    { title: 'Family Command', desc: 'A singular, elegant interface displaying sleep patterns, activity history, and live emergency notifications.', icon: BarChart3 },
  ];

  return (
    <section id="features" className="relative w-full py-24 px-6 lg:px-12 bg-[#050510] border-t border-white/5 font-sans">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 tracking-tight">
            Four Pillars of Protection
          </h2>
          <p className="text-lg text-[#a0aab5] max-w-2xl mx-auto leading-relaxed">
            Everything your family needs to provide continuous care and maintain complete peace of mind.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                className="bg-[#0a0f1d] border border-white/10 rounded-3xl p-10 hover:bg-white/5 transition-all duration-300 group"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.15, duration: 0.8 }}
              >
                <div className="flex items-center gap-6 mb-6">
                  <div className="p-4 rounded-full bg-[#00D2FF]/10 text-[#00D2FF] group-hover:bg-[#00D2FF] group-hover:text-[#050510] transition-colors duration-300">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-white leading-tight">{feature.title}</h3>
                </div>
                <p className="text-[#a0aab5] leading-relaxed text-base md:text-lg">{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ===== TESTIMONIALS SECTION WITH ILLUSTRATIONS =====

const TestimonialsSection = () => {
  const personas = [
    {
      name: 'Subramanyam',
      age: 72,
      location: 'Hyderabad',
      role: 'Retired Engineer',
      story: 'Living alone after my wife passed. My children were always worried about me falling at night. CUSTOS alerts my son immediately if I fall. Now we all sleep peacefully.',
      metric: '24/7 Real-Time Monitoring',
      icon: Clock,
    },
    {
      name: 'Venkateswarulu',
      age: 78,
      location: 'Bangalore',
      role: 'Nursing Home Manager',
      story: 'Managing 60 residents with only 8 night staff was impossible. CUSTOS AI monitors all residents 24/7. We\'ve reduced fall incidents by 85% and staff can focus on actual care.',
      metric: '85% Fewer Incidents',
      icon: TrendingUp,
    },
    {
      name: 'Lakshmi',
      age: 68,
      location: 'Chennai',
      role: 'Widow',
      story: 'My children are abroad. I sometimes forget my medications. CUSTOS reminds me in Telugu, and my daughter gets alerts on her dashboard. I feel supported, not monitored.',
      metric: 'Medication Adherence +92%',
      icon: Heart,
    },
  ];

  return (
    <section id="stories" className="relative w-full py-24 px-6 lg:px-12 bg-[#050510] border-t border-white/5 font-sans">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 tracking-tight">
            Real Stories. Real Impact.
          </h2>
          <p className="text-lg text-[#a0aab5] max-w-2xl mx-auto leading-relaxed">
            Thousands of families across India trust Custos AI to protect their loved ones.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {personas.map((persona, i) => {
            const Icon = persona.icon;
            return (
              <motion.div
                key={i}
                className="bg-[#0a0f1d] border border-white/10 rounded-3xl p-8 hover:border-[#00D2FF]/40 transition-colors duration-500 shadow-xl"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.15, duration: 0.8 }}
              >
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <h4 className="text-2xl font-serif font-bold text-white">{persona.name}</h4>
                    <p className="text-sm font-medium text-[#a0aab5] uppercase tracking-widest mt-1">{persona.role}, {persona.age}</p>
                    <p className="text-xs text-[#6e7681] flex items-center gap-1 mt-2">
                      <MapPin className="w-3 h-3" /> {persona.location}
                    </p>
                  </div>
                  <div className="p-3 rounded-full bg-white/5 border border-white/10">
                    <Icon className="w-6 h-6 text-[#00D2FF]" />
                  </div>
                </div>
                <div className="mb-8">
                  <Star className="w-4 h-4 text-[#00D2FF] inline-block mr-1" />
                  <Star className="w-4 h-4 text-[#00D2FF] inline-block mr-1" />
                  <Star className="w-4 h-4 text-[#00D2FF] inline-block mr-1" />
                  <Star className="w-4 h-4 text-[#00D2FF] inline-block mr-1" />
                  <Star className="w-4 h-4 text-[#00D2FF] inline-block" />
                </div>
                <p className="text-[#e0e0e0] font-light leading-relaxed italic mb-8">"{persona.story}"</p>
                <div className="pt-6 border-t border-white/10">
                  <p className="text-sm font-bold tracking-wide text-[#00D2FF] uppercase">{persona.metric}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Family Dashboard Illustration */}
        <motion.div
          className="bg-[#0a0f1d] border border-white/10 rounded-3xl overflow-hidden p-3 shadow-2xl relative max-w-2xl mx-auto group"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-transparent to-transparent opacity-60 z-10 pointer-events-none rounded-3xl" />
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663070752302/QMFJBEC9qgkAgxUSjFLXYv/family-dashboard-9WeoefMbqs4F2KSHL5Nrhj.webp"
            alt="3D Dashboard Illustration"
            className="w-full h-auto max-h-96 object-contain rounded-2xl drop-shadow-2xl brightness-110"
          />
        </motion.div>
      </div>
    </section>
  );
};

// ===== FACILITY MANAGEMENT SECTION =====

const FacilitySection = () => {
  return (
    <section className="relative w-full py-24 px-6 lg:px-12 bg-[#050510] border-t border-white/5 font-sans">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 tracking-tight">
            Facility Management Made Easy
          </h2>
          <p className="text-lg text-[#a0aab5] max-w-2xl mx-auto">
            Complete visibility and control of your entire facility in one comprehensive, easily understandable dashboard.
          </p>
        </motion.div>

        <motion.div
          className="bg-[#0a0f1d] border border-white/10 rounded-3xl overflow-hidden p-2 shadow-2xl max-w-4xl mx-auto group"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.02 }}
        >
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663070752302/QMFJBEC9qgkAgxUSjFLXYv/facility-management-eWxAB2EfH6BTsL3UzKKs4T.png"
            alt="3D Facility Illustration"
            className="w-full h-auto max-h-80 object-contain rounded-2xl drop-shadow-xl brightness-110"
          />
        </motion.div>
      </div>
    </section>
  );
};

// ===== BOOKING FORM SECTION =====

const BookingFormSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    state: '',
    facilityName: '',
    facilitySize: '',
    userType: '',
    priority: '',
    painPoints: [] as string[],
    notes: '',
  });

  const painPointOptions = [
    'Night staffing crisis',
    'Family anxiety',
    'No real-time alerts',
    'High false alarms',
    'Compliance issues',
  ];

  const handlePainPointChange = (point: string) => {
    setFormData((prev) => ({
      ...prev,
      painPoints: prev.painPoints.includes(point)
        ? prev.painPoints.filter((p) => p !== point)
        : [...prev.painPoints, point],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      '*🏥 CUSTOS AI – Founding Partner Request*',
      '',
      `*Name:* ${formData.name}`,
      `*Email:* ${formData.email}`,
      `*Phone:* ${formData.phone}`,
      `*City:* ${formData.city}, ${formData.state}`,
      `*Facility:* ${formData.facilityName}`,
      `*Facility Size:* ${formData.facilitySize}`,
      `*User Type:* ${formData.userType}`,
      `*Priority:* ${formData.priority}`,
      `*Pain Points:* ${formData.painPoints.join(', ') || 'None selected'}`,
      formData.notes ? `*Notes:* ${formData.notes}` : '',
    ].filter(Boolean).join('\n');

    window.open(`https://wa.me/917416636417?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const inputClass = 'w-full bg-[#050510]/50 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-[#6e7681] focus:outline-none focus:border-[#00D2FF]/50 focus:ring-1 focus:ring-[#00D2FF]/50 transition-all font-medium';
  const selectClass = `${inputClass} text-[#6e7681] appearance-none`;

  return (
    <section id="contact" className="relative w-full py-24 px-6 lg:px-12 bg-[#050510] border-t border-white/5 font-sans">
      <div className="max-w-3xl mx-auto">

        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 tracking-tight">
            Ready to Transform Care?
          </h2>
          <p className="text-lg text-[#a0aab5]">
            Join the revolution in elder care and experience the future of senior living that truly cares. Fill the form and we'll reach out on WhatsApp instantly.
          </p>
        </motion.div>

        <motion.div
          className="bg-[#0a0f1d] border border-white/10 shadow-2xl rounded-3xl p-8 md:p-12"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name + Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input type="text" placeholder="Your Name" value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={inputClass} required />
              <input type="email" placeholder="Email Address" value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={inputClass} required />
            </div>

            {/* Phone + Facility */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input type="tel" placeholder="Phone Number" value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className={inputClass} required />
              <input type="text" placeholder="Facility Name" value={formData.facilityName}
                onChange={(e) => setFormData({ ...formData, facilityName: e.target.value })}
                className={inputClass} required />
            </div>

            {/* City + State */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input type="text" placeholder="City" value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className={inputClass} required />
              <input type="text" placeholder="State" value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className={inputClass} required />
            </div>

            {/* Facility Size + User Type */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <select value={formData.facilitySize}
                onChange={(e) => setFormData({ ...formData, facilitySize: e.target.value })}
                className={selectClass} required>
                <option value="">Facility Size</option>
                <option value="1–50 residents">Small (1–50 residents)</option>
                <option value="51–200 residents">Medium (51–200 residents)</option>
                <option value="200+ residents">Large (200+ residents)</option>
              </select>
              <select value={formData.userType}
                onChange={(e) => setFormData({ ...formData, userType: e.target.value })}
                className={selectClass} required>
                <option value="">User Type</option>
                <option value="Individual">Individual</option>
                <option value="Care Home">Care Home</option>
                <option value="Old Age Home">Old Age Home</option>
              </select>
            </div>

            {/* Priority */}
            <select value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              className={selectClass} required>
              <option value="">Select Priority</option>
              <option value="🔥 Urgent">🔥 Urgent</option>
              <option value="⚡ Moderate">⚡ Moderate</option>
              <option value="🧊 Low">🧊 Low</option>
            </select>

            {/* Pain Points */}
            <div>
              <p className="text-sm font-semibold text-white mb-3 tracking-wide">Current Pain Points</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {painPointOptions.map((point) => (
                  <label key={point} className="flex items-center gap-3 cursor-pointer group p-3 rounded-xl border border-white/5 hover:border-white/15 hover:bg-white/5 transition-all">
                    <input type="checkbox"
                      checked={formData.painPoints.includes(point)}
                      onChange={() => handlePainPointChange(point)}
                      className="w-4 h-4 rounded accent-[#00D2FF]" />
                    <span className="text-sm text-[#a0aab5] group-hover:text-white transition-colors">{point}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Notes */}
            <textarea placeholder="Any additional notes or questions..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className={`${inputClass} resize-none`} rows={3} />

            {/* Submit → WhatsApp */}
            <motion.button
              type="submit"
              className="w-full group flex items-center justify-center gap-3 rounded-full border border-[#00D2FF]/40 bg-[#00D2FF]/10 hover:bg-[#00D2FF]/20 px-8 py-5 text-[#00D2FF] font-bold text-lg transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.528 5.845L0 24l6.336-1.503A11.938 11.938 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.817 9.817 0 01-5.006-1.369l-.36-.214-3.727.884.938-3.63-.234-.374A9.783 9.783 0 012.182 12C2.182 6.575 6.575 2.182 12 2.182S21.818 6.575 21.818 12 17.425 21.818 12 21.818z" />
              </svg>
              Send via WhatsApp
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

          </form>
        </motion.div>
      </div>
    </section>
  );
};

// ===== FOOTER SECTION =====

const Footer = () => {
  return (
    <footer className="relative w-full bg-[#050510] text-[#a0aab5] py-16 px-6 lg:px-12 border-t border-white/5 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="text-xl font-bold text-white tracking-wide">CUSTOS</div>
            </div>
            <p className="text-[#6e7681] leading-relaxed text-sm">
              Every elderly life deserves a dignified guardian. Simple, AI-powered protection for India's super seniors.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Problem', 'Solution', 'Features'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-[#6e7681] hover:text-[#00D2FF] transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-sm">Contact</h4>
            <div className="space-y-3 text-[#6e7681] text-sm">
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-white" /> +91 7416636417
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-white" /> p.varunthej@gmail.com
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-sm">Follow</h4>
            <div className="flex gap-4 text-sm">
              <a href="https://linkedin.com" className="text-[#6e7681] hover:text-[#00D2FF] transition-colors">
                LinkedIn
              </a>
              <a href="https://github.com" className="text-[#6e7681] hover:text-[#00D2FF] transition-colors">
                GitHub
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-white/10 pt-8 text-center text-[#6e7681] text-xs font-medium tracking-wide"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <p>© 2026 CUSTOS AI. All rights reserved. | Privacy Policy | Terms of Service</p>
        </motion.div>
      </div>
    </footer>
  );
};

// ===== MAIN APP =====

export default function App() {
  return (
    <div className="w-full bg-[#0a0e27] text-[#e0e0e0] overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <FeaturesSection />
        <TestimonialsSection />
        <FacilitySection />
        <BookingFormSection />
      </main>
      <Footer />
    </div>
  );
}
