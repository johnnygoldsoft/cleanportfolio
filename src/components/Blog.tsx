import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BLOG_POSTS } from '../constants';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Blog = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.blog-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="blog" ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-display font-bold mb-4">Latest Articles</h2>
            <p className="text-foreground/60">
              Sharing my thoughts on software development, SaaS architecture, and performance optimization.
            </p>
          </div>
          <button className="px-8 py-3 border border-gray-200 rounded-full font-bold hover:bg-gray-50 transition-all">
            View All Posts
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {BLOG_POSTS.map((post) => (
            <article key={post.id} className="blog-card group cursor-pointer">
              <div className="aspect-video rounded-[2rem] overflow-hidden mb-8 relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur-md rounded-xl text-xs font-bold uppercase tracking-wider">
                  Development
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm text-foreground/40 font-bold uppercase tracking-widest mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors leading-tight">
                {post.title}
              </h3>
              <p className="text-foreground/60 mb-6 leading-relaxed">
                {post.excerpt}
              </p>
              <div className="flex items-center gap-2 text-primary font-bold group/link">
                Read Article
                <ArrowRight className="w-5 h-5 group-hover/link:translate-x-1 transition-transform" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
