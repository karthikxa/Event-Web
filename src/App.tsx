import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Star, 
  ArrowRight, 
  GraduationCap, 
  Briefcase, 
  Quote, 
  User, 
  Mail, 
  Instagram, 
  Globe, 
  Menu,
  Sparkles,
  Handshake,
  Zap,
  ArrowUpRight,
  Music,
  PartyPopper
} from 'lucide-react';

// --- Components ---

const MagicBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width: number, height: number;
    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    class Stream {
      pts: { x: number; y: number }[] = [];
      cnt = 5;
      spd = Math.random() * 0.001 + 0.0005;
      off = Math.random() * 1000;

      constructor() {
        for (let t = 0; t < this.cnt; t++) {
          this.pts.push({ x: Math.random() * width, y: height - (height / this.cnt) * t });
        }
      }

      update(t: number) {
        for (let s = 0; s < this.cnt; s++) {
          this.pts[s].x += Math.sin(t * this.spd + s + this.off) * 1.5;
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.beginPath();
        ctx.moveTo(this.pts[0].x, this.pts[0].y);
        for (let s = 1; s < this.pts.length - 1; s++) {
          const e = (this.pts[s].x + this.pts[s + 1].x) / 2;
          const i = (this.pts[s].y + this.pts[s + 1].y) / 2;
          ctx.quadraticCurveTo(this.pts[s].x, this.pts[s].y, e, i);
        }
        ctx.strokeStyle = 'rgba(198, 168, 124, 0.05)';
        ctx.lineWidth = 60;
        ctx.lineCap = 'round';
        ctx.shadowBlur = 40;
        ctx.shadowColor = 'rgba(198, 168, 124, 0.05)';
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    const streams = [new Stream(), new Stream(), new Stream()];
    let animationFrame: number;

    const animate = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      if (window.innerWidth > 768) {
        streams.forEach(s => {
          s.update(t);
          s.draw(ctx);
        });
      }
      animationFrame = requestAnimationFrame(animate);
    };
    animate(0);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 w-full h-full z-0 pointer-events-none opacity-40 mix-blend-screen transition-opacity duration-700" 
    />
  );
};

const Particles = () => {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    const count = 20;
    const newParticles = Array.from({ length: count }).map((_, i) => ({
      id: i,
      size: Math.random() * 2 + 1,
      left: Math.random() * 100,
      duration: Math.random() * 15 + 10,
      delay: -Math.random() * 20,
      opacity: Math.random() * 0.3 + 0.1
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="particle-container">
      {particles.map(p => (
        <div 
          key={p.id}
          className="particle"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}vw`,
            '--duration': `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--opacity': p.opacity
          } as any}
        />
      ))}
    </div>
  );
};

const Reveal = ({ children, delay = 0, className = "" }: { children?: React.ReactNode, delay?: number, className?: string, key?: React.Key }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref} 
      className={`reveal-hidden ${isVisible ? 'reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="relative">
      <MagicBackground />
      <Particles />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 md:py-8 flex justify-between items-center mix-blend-difference pointer-events-none">
        <Reveal className="pointer-events-auto">
          <a href="#" className="flex flex-col items-center leading-none group cursor-pointer">
            <span className="font-ancient text-lg text-[#c6a87c] font-bold tracking-widest group-hover:text-white transition-colors">THE</span>
            <span className="font-ancient text-2xl text-slate-100 font-bold tracking-[0.2em]">EVENT</span>
            <span className="font-ancient text-xs text-[#c6a87c] tracking-[0.5em] mt-1 group-hover:text-white transition-colors">COMPANY</span>
          </a>
        </Reveal>
        <div className="hidden md:flex gap-8 pointer-events-auto items-center">
          {['About', 'Events', 'Shows', 'Team', 'Partners'].map((item, i) => (
            <Reveal key={item} delay={200 + i * 100}>
              <a href={`#${item.toLowerCase()}`} className="text-[10px] uppercase tracking-widest text-slate-400 hover:text-[#c6a87c] transition-colors duration-500">
                {item}
              </a>
            </Reveal>
          ))}
          <Reveal delay={700}>
            <a href="#contact" className="px-5 py-2.5 border border-[#c6a87c]/40 rounded-sm text-[10px] uppercase tracking-widest text-[#c6a87c] hover:bg-[#c6a87c]/10 hover:border-[#c6a87c] transition-all">
              Enquire
            </a>
          </Reveal>
        </div>
        <div className="md:hidden pointer-events-auto text-[#c6a87c]">
          <Menu size={24} />
        </div>
      </nav>

      {/* Hero Section */}
      <header className="min-h-screen flex flex-col relative items-center justify-center px-6 overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1544911845-1f34a3eb46b1?q=80&w=2500&auto=format&fit=crop" 
            className="w-full h-full object-cover transition-all duration-[3s] scale-105 grayscale opacity-20" 
            alt="Performer"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
        </div>

        <div className="relative z-10 text-center max-w-6xl space-y-8 mt-20">
          <Reveal delay={300}>
            <div className="flex items-center justify-center gap-3 text-[#c6a87c] opacity-90">
              <Sparkles size={16} />
              <p className="text-xs uppercase tracking-[0.4em] font-medium">
                Corporate Events • Weddings • Productions
              </p>
            </div>
          </Reveal>

          <Reveal delay={600}>
            <h1 className="font-ancient text-6xl md:text-9xl tracking-tight text-slate-100 font-bold leading-none drop-shadow-2xl">
              THE EVENT<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c6a87c] via-[#eaddcf] to-[#c6a87c] opacity-90">COMPANY</span>
            </h1>
          </Reveal>

          <Reveal delay={900}>
            <p className="font-cinematic text-lg md:text-2xl text-slate-300 italic font-light max-w-2xl mx-auto leading-relaxed">
              Crafting extraordinary moments and seamless event experiences that leave a lasting impression.
            </p>
          </Reveal>
          
          <Reveal delay={1100} className="pt-8">
            <a href="#contact" className="group inline-flex items-center gap-4 text-xs uppercase tracking-widest text-slate-400 hover:text-[#c6a87c] transition-colors">
              <span className="border-b border-transparent group-hover:border-[#c6a87c] transition-all pb-1">Book an Artist</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </Reveal>
        </div>
      </header>

      {/* About Us Section */}
      <section id="about" className="py-32 px-6 md:px-12 max-w-screen-xl mx-auto relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
          <div className="hidden md:block md:col-span-1 h-full relative">
            <Reveal className="absolute left-0 top-0 bottom-0 w-px magic-line active" />
          </div>

          <div className="md:col-span-11 space-y-12">
            <Reveal>
              <span className="text-xs text-[#c6a87c] uppercase tracking-[0.2em] opacity-80">
                Who We Are
              </span>
              <h2 className="mt-6 font-cinematic text-4xl md:text-5xl text-slate-200 tracking-tight leading-snug">
                Extraordinary events bring<br />
                <span className="text-slate-600">visions to life.</span>
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-white/5 pt-12 text-slate-400 font-light leading-loose text-sm md:text-base">
              <Reveal delay={200}>
                <p>
                  At The Event Company, we believe that every gathering is an opportunity to create something truly remarkable. Specialising in end-to-end event management, we design and execute high-profile corporate functions, elegant weddings, and large-scale public productions across the globe.
                </p>
              </Reveal>
              <Reveal delay={400}>
                <p>
                  From intimate brand launches to massive music festivals, our team combines creative vision with meticulous planning to deliver seamless experiences. Our mission is simple: to transform your ideas into reality, ensuring every detail is perfect and every guest is captivated from start to finish.
                </p>
              </Reveal>
            </div>
            
            <Reveal delay={600} className="pt-8 flex flex-wrap gap-6">
              <div className="flex items-center gap-2 opacity-50 text-xs uppercase tracking-widest">
                <Zap size={14} className="text-[#c6a87c]" /> Expanding into Advertising
              </div>
              <div className="flex items-center gap-2 opacity-50 text-xs uppercase tracking-widest">
                <Handshake size={14} className="text-[#c6a87c]" /> Brand Collaborations
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Shows Categories */}
      <section id="shows" className="py-24 bg-[#08080a] relative overflow-hidden border-t border-white/5">
        <div className="px-6 md:px-12 max-w-screen-xl mx-auto">
          <Reveal className="mb-16 text-center">
            <span className="text-xs text-[#c6a87c] uppercase tracking-[0.2em]">Our Expertise</span>
            <h3 className="font-cinematic text-3xl md:text-4xl text-slate-200 mt-4">Production Types</h3>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Corporate Events */}
            <Reveal className="group relative overflow-hidden rounded-sm bg-[#050505] border border-white/5 p-10 h-96 flex flex-col justify-end">
              <img 
                src="https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1920&auto=format&fit=crop" 
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700" 
                alt="Corporate Events"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 text-[#c6a87c]">
                  <Briefcase size={20} />
                  <span className="text-xs uppercase tracking-widest">Professional</span>
                </div>
                <h4 className="font-cinematic text-3xl text-white mb-4">Corporate Events</h4>
                <p className="text-sm text-slate-400 font-light mb-6 line-clamp-2">
                  Seamlessly executed conferences, galas, and brand activations that reflect your excellence.
                </p>
                <div className="flex gap-3 text-[10px] uppercase tracking-wider text-white/70">
                  <span className="px-2 py-1 border border-white/10 bg-white/5">Conferences</span>
                  <span className="px-2 py-1 border border-white/10 bg-white/5">Galas</span>
                  <span className="px-2 py-1 border border-white/10 bg-white/5">Launches</span>
                </div>
              </div>
            </Reveal>

            {/* Private Celebrations */}
            <Reveal delay={200} className="group relative overflow-hidden rounded-sm bg-[#050505] border border-white/5 p-10 h-96 flex flex-col justify-end">
              <img 
                src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1920&auto=format&fit=crop" 
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700" 
                alt="Private Celebrations"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 text-[#c6a87c]">
                  <PartyPopper size={20} />
                  <span className="text-xs uppercase tracking-widest">Personal</span>
                </div>
                <h4 className="font-cinematic text-3xl text-white mb-4">Private Celebrations</h4>
                <p className="text-sm text-slate-400 font-light mb-6">
                  Intimate weddings and milestone celebrations designed with elegance and personal touch.
                </p>
                <div className="w-8 h-[1px] bg-[#c6a87c] group-hover:w-16 transition-all duration-500" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="events" className="py-32 px-6 md:px-12 max-w-screen-xl mx-auto space-y-32">
        <Reveal className="text-center mb-16">
          <h3 className="font-ancient text-4xl text-slate-200">Featured Events</h3>
        </Reveal>

        {/* Event 1 */}
        <Reveal className="group relative">
          <div className="flex flex-col md:flex-row gap-8 md:items-end justify-between mb-8 border-b border-white/5 pb-6">
            <div>
              <h3 className="font-cinematic text-3xl md:text-4xl text-slate-300 font-normal tracking-tight group-hover:text-[#c6a87c] transition-colors duration-700">
                Global Tech Summit
              </h3>
              <p className="mt-2 text-xs text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c6a87c]" /> International Conference
              </p>
            </div>
          </div>
          <div className="w-full aspect-[21/9] bg-[#0c0d10] overflow-hidden relative rounded-sm">
            <img 
              src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=1920&auto=format&fit=crop" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.02] transition-all duration-[1.5s] ease-out" 
              alt="Conference"
              referrerPolicy="no-referrer"
            />
          </div>
        </Reveal>

        {/* Event 2 */}
        <Reveal className="group relative">
          <div className="flex flex-col md:flex-row gap-8 md:items-end justify-between mb-8 border-b border-white/5 pb-6">
            <div>
              <h3 className="font-cinematic text-3xl md:text-4xl text-slate-300 font-normal tracking-tight group-hover:text-[#c6a87c] transition-colors duration-700">
                The Royal Gala
              </h3>
              <p className="mt-2 text-xs text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c6a87c]" /> Luxury Wedding
              </p>
            </div>
          </div>
          <div className="w-full aspect-[21/9] bg-[#0c0d10] overflow-hidden relative rounded-sm">
            <img 
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1920&auto=format&fit=crop" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.02] transition-all duration-[1.5s] ease-out" 
              alt="Gala"
              referrerPolicy="no-referrer"
            />
          </div>
        </Reveal>
      </section>

      {/* Partners */}
      <section id="partners" className="py-24 border-t border-white/5 bg-[#050505] relative">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="flex flex-col md:flex-row justify-between items-start mb-16 gap-8">
            <div>
              <p className="text-xs text-[#c6a87c] uppercase tracking-[0.3em] mb-2">Our Network</p>
              <h3 className="font-cinematic text-3xl text-slate-200">Strategic Partners</h3>
            </div>
            <div className="glass-panel px-6 py-4 rounded-sm border border-[#c6a87c]/20 flex items-center gap-4">
              <Music className="text-[#c6a87c] w-5 h-5" />
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">Light & Sound Partner</p>
                <p className="text-slate-200 font-ancient tracking-wide">VIGOR MENTORS</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 border-t border-b border-white/5 py-12">
            {['REAL HOST', 'DMF', 'PLAYGROUND', 'OML', 'ORIOLE', 'LVC'].map(partner => (
              <div key={partner} className="flex items-center justify-center h-20 group hover:bg-white/5 transition-colors rounded-sm">
                <span className="font-body font-bold text-slate-500 group-hover:text-slate-200 tracking-wider transition-colors">{partner}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-24 px-6 md:px-12 max-w-screen-xl mx-auto">
        <Reveal className="mb-16 text-center">
          <span className="text-xs text-[#c6a87c] uppercase tracking-[0.2em]">The Curators</span>
          <h3 className="font-cinematic text-3xl md:text-4xl text-slate-200 mt-4">Meet Our Team</h3>
        </Reveal>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { role: 'Director', sub: 'Production Head' },
            { role: 'Creative Lead', sub: 'Design & Concept' },
            { role: 'Artist Manager', sub: 'Talent Relations' }
          ].map((member, i) => (
            <Reveal key={member.role} delay={i * 100} className="group p-6 glass-panel rounded-sm hover:border-[#c6a87c]/30 transition-all duration-500">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#c6a87c]/20 transition-colors">
                <User className="text-slate-400 group-hover:text-[#c6a87c]" />
              </div>
              <h4 className="text-slate-200 font-cinematic text-xl">{member.role}</h4>
              <p className="text-[10px] text-[#c6a87c] uppercase tracking-widest mt-1">{member.sub}</p>
              <div className="mt-4 pt-4 border-t border-white/5">
                <Mail className="text-slate-500 hover:text-white cursor-pointer w-4 h-4" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Feedback */}
      <section className="py-24 bg-[#08080a] border-t border-white/5">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <Reveal className="mb-12 text-center">
            <h3 className="font-cinematic text-3xl text-slate-200">Audience Applause</h3>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { text: '"The attention to detail was immaculate. The Event Company didn\'t just organize an event; they crafted a memory."', author: 'Rahul S.', role: 'Corporate Client' },
              { text: '"Best wedding planning we\'ve seen. The coordination was insane and the production quality was top tier."', author: 'Priya M.', role: 'Private Client' },
              { text: '"Professional, punctual, and creatively brilliant. They handle the chaos so we can enjoy the moment."', author: 'Ankit V.', role: 'Event Partner' }
            ].map((f, i) => (
              <Reveal key={i} delay={i * 100} className="p-8 bg-[#050505] border border-white/5 rounded-sm relative">
                <Quote className="text-[#c6a87c] w-6 h-6 absolute top-6 right-6 opacity-30" />
                <p className="text-slate-400 text-sm font-light leading-loose mb-6">{f.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-800" />
                  <div>
                    <p className="text-xs text-slate-300 font-medium">{f.author}</p>
                    <p className="text-[10px] text-slate-600">{f.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-6 md:px-12 max-w-screen-xl mx-auto border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          <Reveal className="space-y-8">
            <div>
              <h2 className="font-cinematic text-4xl md:text-5xl text-slate-200 mb-6">Partner With Us</h2>
              <p className="text-slate-500 font-light leading-relaxed">
                Looking for a professional partner to bring your event vision to life? We collaborate with brands and individuals globally.
              </p>
            </div>
            
            <div className="p-8 glass-panel border border-[#c6a87c]/20 rounded-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#c6a87c]/10 flex items-center justify-center text-[#c6a87c]">
                  <Calendar size={20} />
                </div>
                <h4 className="font-ancient text-xl text-slate-200">Event Enquiry</h4>
              </div>
              <p className="text-xs text-slate-400 mb-6">Send us your requirements and let's start planning your next big event.</p>
              <a href="mailto:hello@theeventcompany.com" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#c6a87c] hover:text-white transition-colors">
                hello@theeventcompany.com <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="space-y-4 pt-8">
              <p className="text-xs text-slate-600 uppercase tracking-widest">Connect Socially</p>
              <div className="flex gap-6 text-slate-400">
                <Instagram className="hover:text-[#c6a87c] transition-colors cursor-pointer" />
                <Globe className="hover:text-[#c6a87c] transition-colors cursor-pointer" />
                <Mail className="hover:text-[#c6a87c] transition-colors cursor-pointer" />
              </div>
            </div>
          </Reveal>

          <Reveal className="glass-panel p-8 md:p-12 rounded-sm border border-white/5">
            <h3 className="font-ancient text-2xl text-slate-200 mb-8">Customer Query</h3>
            <form className="space-y-8" onSubmit={e => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500">Name</label>
                <input type="text" className="w-full border-b border-slate-700 py-2 text-slate-200 focus:border-[#c6a87c] outline-none transition-colors placeholder-slate-700 bg-transparent" placeholder="Your full name" />
              </div>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-slate-500">Email</label>
                  <input type="email" className="w-full border-b border-slate-700 py-2 text-slate-200 focus:border-[#c6a87c] outline-none transition-colors placeholder-slate-700 bg-transparent" placeholder="hello@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-slate-500">Subject</label>
                  <select className="w-full border-b border-slate-700 py-2 text-slate-400 focus:border-[#c6a87c] outline-none transition-colors bg-transparent">
                    <option className="bg-black">General Inquiry</option>
                    <option className="bg-black">Book a Show</option>
                    <option className="bg-black">Ticket Support</option>
                    <option className="bg-black">Partnership</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500">Message</label>
                <textarea className="w-full border-b border-slate-700 py-2 text-slate-200 focus:border-[#c6a87c] outline-none transition-colors placeholder-slate-700 bg-transparent resize-none h-24" placeholder="How can we help you?" />
              </div>

              <button type="submit" className="w-full py-4 bg-[#c6a87c]/10 border border-[#c6a87c]/30 text-[#c6a87c] text-xs uppercase tracking-[0.2em] hover:bg-[#c6a87c] hover:text-black transition-all duration-500">
                Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-6 md:px-12 border-t border-white/5 relative overflow-hidden bg-[#030303]">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-96 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#c6a87c]/10 to-transparent pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-12">
          <Reveal className="flex flex-col items-center leading-none opacity-50 hover:opacity-100 transition-opacity">
            <span className="font-ancient text-lg text-[#c6a87c] font-bold tracking-widest">THE</span>
            <span className="font-ancient text-2xl text-slate-300 font-bold tracking-[0.2em]">EVENT</span>
            <span className="font-ancient text-[10px] text-[#c6a87c] tracking-[0.5em] mt-1">COMPANY</span>
          </Reveal>

          <Reveal delay={200} className="flex flex-wrap justify-center gap-8 md:gap-16 text-[10px] text-slate-500 uppercase tracking-widest pt-8">
            {['About', 'Corporate Events', 'Private Events', 'Contact'].map(link => (
              <a key={link} href="#" className="hover:text-[#c6a87c] transition-colors duration-500">{link}</a>
            ))}
          </Reveal>

          <Reveal delay={400}>
            <div className="flex flex-col items-center gap-4">
              <p className="text-[10px] text-slate-800 uppercase tracking-widest">
                © 2025 The Event Company. All Rights Reserved.
              </p>
              <a 
                href="https://zodzy.in" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[10px] text-[#c6a87c] uppercase tracking-widest hover:text-white transition-colors"
              >
                made by zodzy agency
              </a>
            </div>
          </Reveal>
        </div>
      </footer>
    </div>
  );
}
