import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCES } from '../constants';

gsap.registerPlugin(ScrollTrigger);

export const Experience = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.exp-item', 
        {
          x: -50,
          opacity: 0
        },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out'
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl font-display font-bold mb-8">About Me</h2>
            <div className="space-y-6 text-lg text-foreground/70 leading-relaxed">
              <p>
                I'm a Full Stack Developer with over 8 years of experience in building digital products. 
                My journey started with a passion for solving complex problems through code, which led me 
                to specialize in scalable web architectures and SaaS development.
              </p>
              <p>
                I believe that great software is not just about code, but about creating meaningful 
                experiences that solve real-world problems. My approach combines technical excellence 
                with a deep understanding of business goals and user needs.
              </p>
              <div className="pt-8 grid grid-cols-2 gap-8">
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">8+</div>
                  <div className="text-sm font-bold text-foreground/40 uppercase tracking-widest">Years Exp</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">150+</div>
                  <div className="text-sm font-bold text-foreground/40 uppercase tracking-widest">Projects</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-10 flex items-center gap-4">
              Professional Journey
              <div className="h-[1px] flex-1 bg-gray-200" />
            </h3>
            <div className="space-y-12">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="exp-item relative pl-8 border-l-2 border-primary/20">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 bg-primary rounded-full border-4 border-white shadow-sm" />
                  <div className="text-sm font-bold text-primary mb-2">{exp.period}</div>
                  <h4 className="text-xl font-bold mb-1">{exp.role}</h4>
                  <div className="text-foreground/50 font-bold mb-4">{exp.company}</div>
                  <ul className="space-y-3">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-sm text-foreground/60 flex items-start gap-3">
                        <div className="w-1.5 h-1.5 bg-primary/40 rounded-full mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
