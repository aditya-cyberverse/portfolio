'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, ChevronDown, Terminal, Zap, Brain, Cog, Cloud } from 'lucide-react';

export default function PortfolioLanding() {
  const [scrollY, setScrollY] = useState(0);
  const [isNavOpen, setIsNavOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navbar Component
  const Navbar = () => (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/30 border-b border-white/10"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
        >
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-sm" />
          <span className="text-white font-bold text-lg tracking-tighter font-['Space_Grotesk']">
            NEXUS
          </span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-white/60 hover:text-white text-sm transition">
            Services
          </a>
          <a href="#work" className="text-white/60 hover:text-white text-sm transition">
            Work
          </a>
          <a href="#contact" className="text-white/60 hover:text-white text-sm transition">
            Contact
          </a>
        </div>

        {/* Deploy Service Button */}
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(34, 197, 94, 0.5)' }}
          whileTap={{ scale: 0.95 }}
          className="hidden md:block px-6 py-2 bg-gradient-to-r from-green-400 to-emerald-500 text-black font-bold text-sm rounded-lg shadow-lg hover:shadow-green-500/50 transition-all"
        >
          Deploy Service
        </motion.button>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsNavOpen(!isNavOpen)}
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isNavOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/10 bg-black/50 backdrop-blur-md px-6 py-4 space-y-4"
          >
            <a href="#services" className="block text-white/60 hover:text-white transition">
              Services
            </a>
            <a href="#work" className="block text-white/60 hover:text-white transition">
              Work
            </a>
            <a href="#contact" className="block text-white/60 hover:text-white transition">
              Contact
            </a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="w-full px-6 py-2 bg-gradient-to-r from-green-400 to-emerald-500 text-black font-bold text-sm rounded-lg"
            >
              Deploy Service
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );

  // Hero Section
  const HeroSection = () => (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24">
      <motion.div
        className="text-center z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {/* Main Headline */}
        <h1 className="font-['Space_Grotesk'] text-6xl md:text-8xl font-black text-white mb-2 tracking-tighter">
          Intelligence,
        </h1>
        <h2 className="font-['Space_Grotesk'] text-6xl md:text-8xl font-black mb-8">
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-500 text-transparent bg-clip-text">
            Automated.
          </span>
        </h2>

        {/* Subheadline */}
        <motion.p
          className="font-mono text-cyan-300/80 text-sm md:text-base mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {'> Architecting LLM Workflows & Autonomous Pipelines'}
        </motion.p>

        {/* Description */}
        <motion.div
          className="max-w-xl mx-auto text-white/70 text-sm md:text-base leading-relaxed mb-12 space-y-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p>
            Transform operational chaos into elegant automation. I architect intelligent systems that scale your business without scaling headcount.
          </p>
          <p className="text-white/50 text-xs font-mono">
            Prompt Engineering • Gen AI Integration • Business Process Automation
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-400 text-black font-bold rounded-lg shadow-lg hover:shadow-cyan-500/50 transition-all mb-16"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          Explore Services
        </motion.button>
      </motion.div>

      {/* Pulsating Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <p className="text-white/40 text-xs font-mono">SCROLL</p>
        <ChevronDown size={20} className="text-cyan-400/60" />
      </motion.div>
    </div>
  );

  // Service Cards Component
  const ServiceCard = ({ icon: Icon, title, description, delay, index }) => (
    <motion.div
      initial={{ opacity: 0, x: index === 0 ? -100 : index === 2 ? 100 : 0, y: 100 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true, margin: '-100px' }}
      whileHover={{ scale: 1.05, y: -10 }}
      className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-8 md:p-10 hover:border-cyan-500/50 transition-all group"
    >
      <div className="mb-6 inline-flex p-3 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-lg group-hover:from-cyan-400/40 group-hover:to-blue-600/40 transition-all">
        <Icon size={28} className="text-cyan-400" />
      </div>

      <h3 className="font-['Space_Grotesk'] text-xl md:text-2xl font-bold text-white mb-3">
        {title}
      </h3>

      <p className="text-white/70 text-sm md:text-base leading-relaxed">
        {description}
      </p>

      <motion.div
        className="mt-4 text-cyan-400 text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity"
        initial={{ x: -10 }}
        whileHover={{ x: 0 }}
      >
        → Learn more
      </motion.div>
    </motion.div>
  );

  // Services Section
  const ServicesSection = () => (
    <section id="services" className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24">
      <motion.div
        className="max-w-6xl w-full"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <motion.h2
          className="font-['Space_Grotesk'] text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Core Services
        </motion.h2>

        <motion.p
          className="text-white/60 text-base md:text-lg mb-16 max-w-2xl font-mono text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          {'> Delivered as premium, production-ready solutions'}
        </motion.p>

        {/* Grid of Services */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          <ServiceCard
            icon={Brain}
            title="Gen AI & Prompt Engineering"
            description="Craft sophisticated AI systems using advanced prompt strategies. From retrieval-augmented generation (RAG) pipelines to multi-agent orchestration, I optimize LLM workflows for accuracy, cost-efficiency, and production reliability."
            delay={0}
            index={0}
          />

          <ServiceCard
            icon={Cog}
            title="Business Automations"
            description="Eliminate repetitive workflows through intelligent automation. I design custom Python/Node.js bots that integrate with your existing stack—streamlining data processing, notifications, reporting, and cross-platform orchestration."
            delay={0.1}
            index={1}
          />

          <ServiceCard
            icon={Cloud}
            title="Hardware-to-Cloud Integrations"
            description="Bridge edge devices with cloud infrastructure. Deploy scalable IoT solutions, real-time data pipelines, and embedded AI models. From sensor data ingestion to predictive analytics, I architect systems that handle enterprise-scale workloads."
            delay={0.2}
            index={2}
          />
        </div>
      </motion.div>
    </section>
  );

  // Process Section (Terminal Style)
  const ProcessSection = () => (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24">
      <motion.div
        className="max-w-4xl w-full backdrop-blur-xl bg-black/40 border border-white/10 rounded-xl p-8 md:p-12 font-mono"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <motion.div
          className="mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <h2 className="font-['Space_Grotesk'] text-3xl md:text-4xl font-black text-white mb-2">
            The Process
          </h2>
          <p className="text-cyan-400/60 text-xs">{'root@nexus:~#'}</p>
        </motion.div>

        <div className="space-y-4 text-sm text-white/80">
          <motion.div
            className="flex gap-3"
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <span className="text-emerald-400">$</span>
            <span>
              <span className="text-cyan-400">discover</span>
              <span className="text-white/50"> goals, constraints, tech stack</span>
            </span>
          </motion.div>

          <motion.div
            className="flex gap-3"
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <span className="text-emerald-400">$</span>
            <span>
              <span className="text-cyan-400">architect</span>
              <span className="text-white/50"> scalable, maintainable systems</span>
            </span>
          </motion.div>

          <motion.div
            className="flex gap-3"
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            <span className="text-emerald-400">$</span>
            <span>
              <span className="text-cyan-400">deploy</span>
              <span className="text-white/50"> to production with full documentation</span>
            </span>
          </motion.div>

          <motion.div
            className="flex gap-3"
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
          >
            <span className="text-emerald-400">$</span>
            <span>
              <span className="text-cyan-400">support</span>
              <span className="text-white/50"> & iterate based on real-world performance</span>
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );

  // Contact/Footer Section (Terminal Style)
  const ContactSection = () => (
    <section id="contact" className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24">
      <motion.div
        className="max-w-4xl w-full"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {/* Terminal Header */}
        <motion.div
          className="backdrop-blur-xl bg-black/50 border border-white/10 rounded-t-xl p-6 md:p-8 border-b-0"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <span className="text-white/40 text-xs font-mono">contact.terminal</span>
          </div>

          <h2 className="font-['Space_Grotesk'] text-3xl md:text-4xl font-black text-white mb-2">
            Ready to Build?
          </h2>
        </motion.div>

        {/* Terminal Body */}
        <motion.div
          className="backdrop-blur-xl bg-black/60 border border-white/10 border-t-0 rounded-b-xl p-6 md:p-8 font-mono text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <div className="space-y-6">
            <motion.div
              className="space-y-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <p className="text-cyan-400">
                {'> Let\'s discuss your project requirements:'}
              </p>
              <div className="space-y-1 text-white/70 ml-4">
                <p>• What problem are you solving?</p>
                <p>• What scale are we targeting?</p>
                <p>• What's your timeline?</p>
              </div>
            </motion.div>

            <motion.div
              className="space-y-3 border-t border-white/10 pt-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <p className="text-white/60">Contact options:</p>
              <div className="space-y-2 ml-4">
                <p>
                  <span className="text-emerald-400">email:</span>
                  <span className="text-white ml-2">hello@nexus.dev</span>
                </p>
                <p>
                  <span className="text-emerald-400">website:</span>
                  <span className="text-cyan-400 ml-2">nexus.dev</span>
                </p>
                <p>
                  <span className="text-emerald-400">timezone:</span>
                  <span className="text-white ml-2">UTC-5 (EST)</span>
                </p>
              </div>
            </motion.div>

            <motion.div
              className="border-t border-white/10 pt-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
              <button className="w-full px-6 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold rounded-lg hover:shadow-cyan-500/50 transition-all hover:shadow-lg">
                Send Project Brief
              </button>
            </motion.div>

            <motion.div
              className="text-white/40 text-xs space-y-1 border-t border-white/10 pt-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              viewport={{ once: true }}
            >
              <p>{'© 2025 Nexus AI. All systems operational.'}</p>
              <p className="text-emerald-400">Status: Ready to Deploy</p>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );

  // Main Render
  return (
    <div className="bg-black text-white overflow-x-hidden min-h-screen">
      {/* Fixed Background Image with Gradient Overlay */}
      <div
        className="fixed inset-0 w-full h-full -z-10"
        style={{
          backgroundImage: 'url(/hero-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />

      {/* Dark Radial Gradient Overlay */}
      <div className="fixed inset-0 -z-10 bg-gradient-radial from-black/40 via-black/60 to-black/90" />

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Process Section */}
      <ProcessSection />

      {/* Contact Section */}
      <ContactSection />
    </div>
  );
}
