import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { motion } from 'motion/react';
import { ArrowRight, Github, Linkedin, Twitter } from 'lucide-react';

export const Hero = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states to prevent flash of unstyled content
      gsap.set(['.hero-cta', '.tech-badge'], { opacity: 0, y: 20 });

      gsap.from(titleRef.current, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        delay: 0.2
      });
      gsap.from(subtitleRef.current, {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        delay: 0.4
      });
      gsap.to('.hero-cta', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.6
      });
      gsap.to('.tech-badge', {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: 'back.out(1.7)',
        delay: 0.8
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center">
        <div className="z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for new projects
          </motion.div>

          <h1 ref={titleRef} className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6">
            Hi, I'm <span className="text-gradient">Morrison</span> — <br />
            Full Stack Developer
          </h1>

          <p ref={subtitleRef} className="text-lg md:text-xl text-foreground/60 max-w-xl mb-10 leading-relaxed">
            I build scalable web apps and SaaS products with a focus on performance, 
            user experience, and clean architecture.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <a
              href="#projects"
              className="hero-cta px-8 py-4 bg-primary text-white rounded-full font-bold hover:shadow-xl hover:shadow-primary/30 transition-all flex items-center gap-2 group"
            >
              View Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="hero-cta px-8 py-4 bg-white text-foreground border border-gray-200 rounded-full font-bold hover:bg-gray-50 transition-all"
            >
              Hire Me
            </a>
          </div>

          <div ref={badgesRef} className="flex flex-wrap gap-3">
            {['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'AWS', 'GSAP'].map((tech) => (
              <span
                key={tech}
                className="tech-badge px-4 py-2 bg-white/50 backdrop-blur-sm border border-gray-100 rounded-lg text-sm font-medium text-foreground/70"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="relative hidden lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative z-10"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Decorative circles */}
              <div className="absolute inset-0 bg-linear-to-tr from-primary/20 to-secondary/20 rounded-full animate-spin-slow" />
              <div className="absolute inset-4 bg-white rounded-full shadow-2xl overflow-hidden">
                <img
                  src="https://picsum.photos/seed/dev/800/800"
                  alt="Developer"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 glass-card p-4 rounded-2xl flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <Github className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-foreground/50 font-bold uppercase">GitHub</div>
                  <div className="text-sm font-bold">500+ Contributions</div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute bottom-10 -left-10 glass-card p-4 rounded-2xl flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                  <Linkedin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-foreground/50 font-bold uppercase">Experience</div>
                  <div className="text-sm font-bold">8+ Years Professional</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
