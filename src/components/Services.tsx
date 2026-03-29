import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.service-card', 
        {
          y: 40,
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
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out'
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-display font-bold mb-4">Services I Offer</h2>
            <p className="text-foreground/60">
              I provide specialized development services focused on delivering real business value 
              through high-quality software solutions.
            </p>
          </div>
          <a href="#contact" className="text-primary font-bold flex items-center gap-2 group">
            Get a custom quote
            <Icons.ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {SERVICES.map((service) => {
            const IconComponent = (Icons as any)[service.icon];
            return (
              <div key={service.id} className="service-card glass-card p-10 rounded-[2.5rem] hover:bg-white transition-all duration-500 group">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <IconComponent className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-foreground/60 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <div className="pt-6 border-t border-gray-100">
                  <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Outcome</div>
                  <div className="text-sm font-medium text-foreground/80">{service.outcome}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
