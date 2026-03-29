import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TECH_STACK } from '../constants';

gsap.registerPlugin(ScrollTrigger);

export const TechStack = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.tech-category', 
        {
          y: 30,
          opacity: 0
        },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none'
          },
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out'
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="tech" ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">My Tech Stack</h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            I use a modern and powerful set of tools to build high-performance applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(TECH_STACK).map(([category, skills]) => (
            <div key={category} className="tech-category glass-card p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 group">
              <h3 className="text-xl font-bold mb-6 text-primary group-hover:translate-x-2 transition-transform">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-gray-50 rounded-lg text-sm font-medium text-foreground/70 hover:bg-primary hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
