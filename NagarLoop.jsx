import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronDown,
  Home,
  Truck,
  Building2,
  BarChart3,
  Zap,
  Leaf,
  TrendingUp,
  MapPin,
  Users,
  Lock,
  Database,
  Award,
  AlertCircle,
  ChevronRight,
  Menu,
  X,
  ArrowRight,
  RecycleIcon,
  Globe,
  CheckCircle,
  Star,
  Play,
  IndianRupee,
  Target,
  Lightbulb,
  Shield,
  BarChart2,
} from 'lucide-react';

// ─── HOOK: Intersection Observer for scroll animations ──────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ─── ANIMATED COUNTER ────────────────────────────────────────────────────────
function AnimatedCounter({ end, prefix = '', suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView(0.3);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end, duration]);
  return <span ref={ref}>{prefix}{count.toLocaleString('en-IN')}{suffix}</span>;
}

// ─── FADE-IN WRAPPER ─────────────────────────────────────────────────────────
function FadeIn({ children, delay = 0, className = '' }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
export default function NagarLoop() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedRisk, setExpandedRisk] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  // ── NAVIGATION ────────────────────────────────────────────────────────────
  const Navigation = () => (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-slate-100' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button onClick={() => scrollTo('home')} className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <span className="text-white text-sm font-black">K</span>
          </div>
          <div>
            <span className={`font-black text-lg tracking-tight transition-colors ${scrolled ? 'text-slate-900' : 'text-white'}`}>
              KAROBARIS
            </span>
            <span className={`text-xs ml-1 font-medium transition-colors ${scrolled ? 'text-teal-600' : 'text-teal-300'}`}>
              by NagarLoop
            </span>
          </div>
        </button>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-slate-700 hover:bg-slate-100' : 'text-white hover:bg-white/10'}`}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <div className="hidden md:flex gap-8 items-center">
          {[
            { label: 'Problem', id: 'problem' },
            { label: 'Unit Economics', id: 'unit-economics' },
            { label: 'Traction', id: 'gtm' },
            { label: 'The Ask', id: 'ask' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`text-sm font-medium transition-colors hover:text-teal-400 ${scrolled ? 'text-slate-600' : 'text-white/80'}`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo('ask')}
            className="px-5 py-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-white text-sm font-bold rounded-full hover:shadow-lg hover:shadow-teal-500/30 hover:scale-105 transition-all duration-200"
          >
            Join the Mission
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-6 py-4 space-y-3 shadow-xl">
          {[
            { label: 'Problem', id: 'problem' },
            { label: 'Unit Economics', id: 'unit-economics' },
            { label: 'Traction', id: 'gtm' },
            { label: 'The Ask', id: 'ask' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="block w-full text-left text-slate-700 text-sm font-medium py-2 hover:text-teal-600 transition-colors"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo('ask')}
            className="w-full py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-white text-sm font-bold rounded-full"
          >
            Join the Mission
          </button>
        </div>
      )}
    </nav>
  );

  // ── HERO ──────────────────────────────────────────────────────────────────
  const Hero = () => (
    <section id="home" className="min-h-screen relative overflow-hidden flex items-center">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950" />
      <div className="absolute inset-0">
        {/* Animated blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-600/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }} />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Floating waste icons */}
      {['♻️', '🌱', '🏙️', '💧', '🌍'].map((emoji, i) => (
        <div
          key={i}
          className="absolute text-3xl opacity-10 select-none pointer-events-none"
          style={{
            left: `${10 + i * 20}%`,
            top: `${15 + (i % 3) * 25}%`,
            animation: `float ${3 + i * 0.5}s ease-in-out infinite alternate`,
            animationDelay: `${i * 0.3}s`,
          }}
        >
          {emoji}
        </div>
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full mb-8 backdrop-blur-sm">
          <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
          <span className="text-teal-300 text-sm font-semibold tracking-wide">India's Waste Crisis Needs This</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-[1.05] tracking-tight">
          Waste that{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-400 to-green-400">
            earns.
          </span>
          <br />
          Cities that{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">
            breathe.
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-4 leading-relaxed font-light">
          <strong className="text-white font-bold">62 million tonnes</strong> of waste are generated every year in India.
          Less than 20% is properly managed. We're fixing that — one ward at a time.
        </p>

        <p className="text-lg text-teal-400 font-semibold mb-12">
          KAROBARIS — India's first end-to-end B2G waste operating system
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
          <button
            onClick={() => scrollTo('solution')}
            className="group px-8 py-4 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-bold rounded-full hover:shadow-2xl hover:shadow-teal-500/40 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
          >
            See How It Works
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => scrollTo('unit-economics')}
            className="px-8 py-4 bg-white/10 text-white font-bold rounded-full border border-white/20 hover:bg-white/20 backdrop-blur-sm transition-all duration-300"
          >
            View Unit Economics
          </button>
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { value: 62, suffix: 'M T', label: 'Annual Waste Generated', prefix: '' },
            { value: 80, suffix: '%', label: 'Goes Unmanaged', prefix: '' },
            { value: 4, suffix: 'Cr+', label: 'Urban Households Affected', prefix: '' },
            { value: 120, suffix: ' Cr', label: '3-Year ARR Target', prefix: '₹' },
          ].map((stat, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm hover:bg-white/10 transition-colors">
              <p className="text-3xl font-black text-white">
                <AnimatedCounter end={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </p>
              <p className="text-slate-400 text-xs mt-1 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Process Flow Diagram */}
        <div className="mt-20 max-w-7xl mx-auto px-4">
          <h3 className="text-sm md:text-base font-black text-teal-400 mb-8 tracking-widest uppercase">The Karobaris Accountability Loop</h3>
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {[
              { emoji: '🏠', step: '01', app: 'Nagarik App', user: 'Citizen', action: 'Segregates & Schedules', detail: 'Wet, dry & hazardous sorted' },
              { arrow: true },
              { emoji: '🚛', step: '02', app: 'Kachra+ App', user: 'Collector', action: 'Picks Up & Tracks', detail: 'AI-optimized collection routes' },
              { arrow: true },
              { emoji: '🏭', step: '03', app: 'NagarDash', user: 'Warehouse', action: 'Aggregates & Sorts', detail: 'Collection & moved to warehouse' },
              { arrow: true },
              { emoji: '♻️', step: '04', app: 'Marketplace', user: 'Industry', action: 'Sent to Suppliers', detail: 'Recycling industries etc.' },
            ].map((item, i) => (
              item.arrow ? (
                <div key={i} className="hidden lg:flex flex-shrink-0 items-center justify-center">
                  <div className="w-6 xl:w-10 h-1 bg-gradient-to-r from-teal-500/50 to-emerald-500/50 rounded-full animate-pulse" />
                  <ChevronRight className="w-5 h-5 xl:w-6 xl:h-6 text-emerald-400 -ml-2" />
                </div>
              ) : (
                <div key={i} className="flex-1 w-full relative group text-center p-6 bg-white/[0.03] rounded-3xl border border-white/10 hover:bg-white/10 hover:border-teal-500/50 transition-all duration-300 backdrop-blur-md">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
                  <div className="text-4xl xl:text-5xl mb-4 transform group-hover:scale-110 transition-transform">{item.emoji}</div>
                  <div className="inline-block px-3 py-1 bg-teal-500/20 text-teal-300 text-[10px] font-black tracking-widest rounded-full mb-3 uppercase">
                    STEP {item.step} · {item.app}
                  </div>
                  <p className="font-bold text-white text-base xl:text-lg leading-tight mb-1">{item.user}</p>
                  <p className="text-teal-400 text-sm font-semibold mb-2">{item.action}</p>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.detail}</p>
                </div>
              )
            ))}
          </div>
        </div>

        <button onClick={() => scrollTo('problem')} className="mt-16 animate-bounce text-slate-400 hover:text-teal-400 transition-colors">
          <ChevronDown className="w-8 h-8 mx-auto" />
        </button>
      </div>
    </section>
  );

  // ── AWARENESS BANNER ─────────────────────────────────────────────────────
  const AwarenessBanner = () => (
    <section className="bg-gradient-to-r from-amber-500 to-orange-500 py-4 overflow-hidden">
      <div className="flex items-center gap-12 animate-marquee whitespace-nowrap">
        {Array(4).fill(0).map((_, i) => (
          <div key={i} className="flex items-center gap-12 mr-12">
            <span className="text-white font-bold text-sm">🚯 India ranks 3rd globally in plastic pollution</span>
            <span className="text-white/60">•</span>
            <span className="text-white font-bold text-sm">♻️ Only 12% of Indian plastic is recycled</span>
            <span className="text-white/60">•</span>
            <span className="text-white font-bold text-sm">🏙️ 43% of urban India lacks formal waste collection</span>
            <span className="text-white/60">•</span>
            <span className="text-white font-bold text-sm">💰 Waste sector can unlock ₹4 Lakh Cr opportunity by 2030</span>
            <span className="text-white/60">•</span>
          </div>
        ))}
      </div>
    </section>
  );

  // ── PROBLEM ───────────────────────────────────────────────────────────────
  const ProblemSection = () => (
    <section id="problem" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 text-sm font-bold rounded-full border border-red-100 mb-6">
            <AlertCircle className="w-4 h-4" />
            THE CRISIS
          </span>
          <h2 className="text-5xl font-black text-slate-900 mb-6 leading-tight">
            India's Waste Crisis Is<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500"> Hiding in Plain Sight</span>
          </h2>
          <p className="text-xl text-slate-500 max-w-3xl mx-auto font-light leading-relaxed">
            Every day, <strong className="text-slate-700">1.7 lakh metric tonnes</strong> of urban solid waste is generated in India.
            The system is broken at every level — and no one is connecting the dots.
          </p>
        </FadeIn>

        {/* Big fact */}
        <FadeIn delay={100} className="mb-16">
          <div className="bg-gradient-to-br from-red-600 to-orange-600 rounded-3xl p-12 text-white text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }}
            />
            <p className="text-8xl font-black mb-4">80%</p>
            <p className="text-2xl font-bold mb-2">of India's waste never gets properly segregated</p>
            <p className="text-red-200 text-lg">It ends up in landfills, drains, rivers, and eventually — our lungs.</p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Home,
              emoji: '🏠',
              title: 'Households',
              problem: 'No incentive to segregate',
              detail: 'Citizens mix all waste — wet, dry, hazardous — into one bin. No system. No accountability.',
              color: 'from-blue-500 to-indigo-600',
              bg: 'bg-blue-50',
            },
            {
              icon: Truck,
              emoji: '🚛',
              title: 'Waste Collectors',
              problem: 'Unorganized & underpaid',
              detail: 'Kachrawallas operate in shadows. No route optimization, no fair wage, no traceability.',
              color: 'from-amber-500 to-orange-600',
              bg: 'bg-amber-50',
            },
            {
              icon: Building2,
              emoji: '🏛️',
              title: 'Municipalities',
              problem: 'Flying blind on data',
              detail: 'No real-time visibility. No compliance tracking. Policy decisions made without ground truth.',
              color: 'from-slate-500 to-slate-700',
              bg: 'bg-slate-50',
            },
            {
              icon: BarChart3,
              emoji: '📊',
              title: 'The System',
              problem: 'Zero accountability layer',
              detail: 'No unified data. No impact measurement. The broken chain means no one is responsible.',
              color: 'from-teal-500 to-emerald-600',
              bg: 'bg-teal-50',
            },
          ].map((item, idx) => (
            <FadeIn key={idx} delay={idx * 100}>
              <div className={`${item.bg} rounded-2xl p-6 h-full border border-white/50 hover:shadow-xl transition-all duration-300 group`}>
                <div className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${item.color} rounded-xl mb-5 text-2xl shadow-lg group-hover:scale-110 transition-transform`}>
                  {item.emoji}
                </div>
                <h3 className="font-black text-slate-900 text-lg mb-1">{item.title}</h3>
                <p className="text-red-600 font-bold text-sm mb-3">{item.problem}</p>
                <p className="text-slate-600 text-sm leading-relaxed">{item.detail}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* SDG alignment */}
        <FadeIn delay={200} className="mt-16">
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 text-white">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <span className="text-teal-400 font-bold text-sm tracking-widest uppercase">Why Now?</span>
                <h3 className="text-2xl font-black mt-2 mb-4">India's Waste Crisis is Also a ₹4 Lakh Crore Opportunity</h3>
                <p className="text-slate-300 leading-relaxed">
                  With India's SBM 2.0, Smart City Mission, and SDG 11 & 12 commitments, governments are legally obligated
                  to improve waste management. The market is there — it just needs infrastructure and a platform to unlock it.
                </p>
              </div>
              <div className="flex gap-4 flex-shrink-0">
                {['SDG 11', 'SDG 12', 'SDG 13', 'SBM 2.0'].map((tag) => (
                  <div key={tag} className="bg-teal-500/20 border border-teal-500/30 rounded-xl px-4 py-3 text-center">
                    <p className="text-teal-300 font-black text-sm">{tag}</p>
                    <p className="text-slate-400 text-xs mt-1">Aligned</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );


  // ── UNIT ECONOMICS ────────────────────────────────────────────────────────
  const UnitEconomicsSection = () => (
    <section id="unit-economics" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 text-sm font-bold rounded-full border border-emerald-200 mb-6">
            <IndianRupee className="w-4 h-4" />
            UNIT ECONOMICS
          </span>
          <h2 className="text-5xl font-black text-slate-900 mb-6 leading-tight">
            Profitable at the Ward Level.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">
              Explosive at Scale.
            </span>
          </h2>
          <p className="text-xl text-slate-500 max-w-3xl mx-auto font-light leading-relaxed">
            We've modelled the economics for a single ward of <strong className="text-slate-700">1,000 households</strong>.
            The numbers work — and they compound powerfully across thousands of wards.
          </p>
        </FadeIn>

        {/* ACTUAL IMAGES from the user's files */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <FadeIn delay={0}>
            <div className="group rounded-3xl overflow-hidden shadow-2xl border border-slate-100 hover:shadow-emerald-200/50 hover:-translate-y-1 transition-all duration-400">
              <div className="bg-gradient-to-r from-teal-600 to-emerald-600 px-8 py-5 flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">🗑️</div>
                <div>
                  <h3 className="text-white font-black text-xl">Bin Set Sales</h3>
                  <p className="text-teal-100 text-sm">One-time hardware revenue · 1,000 households</p>
                </div>
                <div className="ml-auto bg-white/20 border border-white/30 rounded-full px-3 py-1">
                  <span className="text-white text-xs font-bold">33% MARGIN</span>
                </div>
              </div>
              <div className="bg-slate-950 p-2">
                <img
                  src="/images/unit-economics-bins.jpg"
                  alt="Unit Economics Table - Bin Sales showing 1000 households, cost per bin set ₹120, selling price ₹180, net profit ₹60,000"
                  className="w-full rounded-xl"
                  loading="lazy"
                />
              </div>
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 px-8 py-5 flex items-center justify-between">
                <div>
                  <p className="text-slate-500 text-sm">One-time profit per 1,000 households</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-black text-emerald-600">₹60,000</p>
                  <p className="text-emerald-500 text-xs font-bold">Net Profit · 33% Margin</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={120}>
            <div className="group rounded-3xl overflow-hidden shadow-2xl border border-slate-100 hover:shadow-blue-200/50 hover:-translate-y-1 transition-all duration-400">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-5 flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">📅</div>
                <div>
                  <h3 className="text-white font-black text-xl">Monthly Recurring Revenue</h3>
                  <p className="text-blue-100 text-sm">Subscription + resale · per ward / month</p>
                </div>
                <div className="ml-auto bg-white/20 border border-white/30 rounded-full px-3 py-1">
                  <span className="text-white text-xs font-bold">45% MARGIN</span>
                </div>
              </div>
              <div className="bg-slate-950 p-2">
                <img
                  src="/images/unit-economics-monthly.jpg"
                  alt="Monthly Unit Economics showing subscription revenue ₹50,000, waste resale ₹5,000, total revenue ₹55,000, costs ₹30,000, net monthly profit ₹25,000"
                  className="w-full rounded-xl"
                  loading="lazy"
                />
              </div>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-8 py-5 flex items-center justify-between">
                <div>
                  <p className="text-slate-500 text-sm">Recurring monthly profit per ward</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-black text-blue-600">₹25,000</p>
                  <p className="text-blue-500 text-xs font-bold">Monthly · 45% Margin</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Scale Impact Callout */}
        <FadeIn delay={150}>
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 rounded-3xl p-12 text-white relative overflow-hidden">
            <div className="absolute top-4 right-8 text-7xl opacity-10">📈</div>
            <div className="text-center mb-10">
              <h3 className="text-3xl font-black mb-3">What Happens When We Scale?</h3>
              <p className="text-slate-400 max-w-xl mx-auto">These unit economics stay constant — but the impact compounds exponentially across India's 9.8 lakh wards.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
              {[
                { label: 'Initial Bin Sale Profit', value: '₹60K', sub: 'Per 1,000 households', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
                { label: 'Monthly Ward Profit', value: '₹25K', sub: 'Net recurring, per ward', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
                { label: 'At 100 Wards', value: '₹3 Cr', sub: 'Yearly subscription ARR', color: 'text-teal-400', bg: 'bg-teal-500/10 border-teal-500/20' },
                { label: 'At Scale (Y3)', value: '₹120 Cr', sub: 'Total ARR (multi-stream)', color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
              ].map((item, i) => (
                <div key={i} className={`border rounded-2xl p-6 text-center ${item.bg}`}>
                  <p className={`text-4xl font-black ${item.color} mb-2`}>{item.value}</p>
                  <p className="text-white font-bold text-sm mb-1">{item.label}</p>
                  <p className="text-slate-400 text-xs">{item.sub}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-8 text-center">
              <p className="text-slate-300 text-lg max-w-3xl mx-auto">
                <span className="text-white font-black">Every ward added is plug-and-play profit.</span>
                {' '}The same unit economics compound across thousands of wards with near-zero marginal cost increase on the platform layer. This is what makes KAROBARIS a{' '}
                <span className="text-teal-400 font-bold">scalable SaaS infrastructure play</span>, not just a waste startup.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Revenue breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {[
            {
              title: 'Municipal Contracts',
              pct: '60–70%',
              amount: 'of ARR',
              detail: 'Annual SaaS contracts with city corporations for platform licensing & waste management optimization.',
              icon: Building2,
              color: 'bg-slate-50 border-slate-200',
              iconColor: 'text-slate-600',
            },
            {
              title: 'Materials Marketplace',
              pct: '20–25%',
              amount: 'of ARR',
              detail: 'Commission-based platform connecting collectors directly with recyclers & manufacturers.',
              icon: TrendingUp,
              color: 'bg-amber-50 border-amber-200',
              iconColor: 'text-amber-600',
            },
            {
              title: 'Carbon Credits',
              pct: '10–15%',
              amount: 'of ARR',
              detail: 'Monetize verified waste diversion & recycling through certified carbon credit trading.',
              icon: Leaf,
              color: 'bg-emerald-50 border-emerald-200',
              iconColor: 'text-emerald-600',
            },
          ].map((stream, idx) => (
            <FadeIn key={idx} delay={idx * 100}>
              <div className={`rounded-2xl p-7 border ${stream.color} hover:shadow-lg transition-all duration-300`}>
                <stream.icon className={`w-8 h-8 ${stream.iconColor} mb-4`} />
                <h3 className="text-lg font-black text-slate-900 mb-1">{stream.title}</h3>
                <p className="text-3xl font-black text-teal-600 mb-1">{stream.pct}</p>
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-4">{stream.amount}</p>
                <p className="text-slate-600 text-sm leading-relaxed">{stream.detail}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );

  // ── GO TO MARKET ──────────────────────────────────────────────────────────
  const GotoMarketSection = () => (
    <section id="gtm" className="py-28 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 text-sm font-bold rounded-full border border-blue-200 mb-6">
            <Target className="w-4 h-4" />
            EXPANSION STRATEGY
          </span>
          <h2 className="text-5xl font-black text-slate-900 mb-6 leading-tight">
            From One Ward to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-500">
              Every City in India
            </span>
          </h2>
          <p className="text-xl text-slate-500 max-w-3xl mx-auto font-light">
            Phased expansion built on proven unit economics, strong municipal relationships, and a viral product flywheel.
          </p>
        </FadeIn>

        <div className="space-y-6 mb-16">
          {[
            {
              phase: 'Phase 1: Pilot',
              timeline: '6–12 months',
              cities: '1–2 Tier-2 cities',
              wards: '5 pilot wards',
              milestones: ['MVP Launch', 'First Municipal MOU', 'Platform Stabilization', '5,000 households onboarded'],
              target: '₹2–3 Cr Revenue',
              progress: 20,
              color: 'from-teal-500 to-emerald-500',
              status: 'In Progress 🚀',
            },
            {
              phase: 'Phase 2: City Expansion',
              timeline: 'Year 1–2',
              cities: '5–8 cities, 20+ wards',
              wards: '50,000+ households',
              milestones: ['Team Scale-up', 'Municipal Partnerships signed', 'First Material Marketplace revenue', 'Carbon credit certification'],
              target: '₹25–30 Cr Revenue',
              progress: 0,
              color: 'from-blue-500 to-indigo-500',
              status: 'Planned 📋',
            },
            {
              phase: 'Phase 3: State Scale',
              timeline: 'Year 2–3',
              cities: '15–18 cities, statewide presence',
              wards: '10 lakh+ households',
              milestones: ['₹120 Cr ARR', 'State-level data partnerships', 'National Model recognition', 'Series A ready'],
              target: '₹120 Cr ARR',
              progress: 0,
              color: 'from-purple-500 to-pink-500',
              status: 'Vision 🌟',
            },
          ].map((item, idx) => (
            <FadeIn key={idx} delay={idx * 100}>
              <div className="bg-white rounded-2xl p-8 border border-slate-100 hover:shadow-xl transition-all duration-300">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-black text-slate-900">{item.phase}</h3>
                      <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-bold">{item.status}</span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                      <span>⏱️ {item.timeline}</span>
                      <span>📍 {item.cities}</span>
                      <span>🏠 {item.wards}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Revenue Target</p>
                    <p className="text-2xl font-black text-teal-600">{item.target}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex justify-between text-xs text-slate-400 mb-2">
                    <span>Progress</span>
                    <span>{item.progress}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-1000`}
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {item.milestones.map((milestone, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-teal-50 text-teal-700 text-xs font-bold rounded-full border border-teal-200"
                    >
                      ✓ {milestone}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Financials */}
        <FadeIn delay={100} className="bg-white rounded-2xl p-10 border border-slate-100 shadow-sm">
          <h3 className="text-2xl font-black text-slate-900 mb-8 text-center">Revenue Growth Projection</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              { year: 'Year 1', metric: '₹2–3 Cr', label: 'Seed Revenue', color: 'text-teal-600', bar: 3 },
              { year: 'Year 2', metric: '₹25–30 Cr', label: 'Growth Phase', color: 'text-blue-600', bar: 25 },
              { year: 'Year 3', metric: '₹120 Cr', label: 'ARR Target', color: 'text-purple-600', bar: 100 },
            ].map((item, idx) => (
              <div key={idx} className="bg-slate-50 rounded-2xl p-6 border border-slate-100 text-center">
                <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">{item.year}</p>
                <p className={`text-4xl font-black ${item.color} mt-2`}>{item.metric}</p>
                <p className="text-slate-500 text-sm mt-2">{item.label}</p>
              </div>
            ))}
          </div>

          {/* Bar chart visualization */}
          <div className="flex items-end justify-around gap-4 h-48 px-8">
            {[
              { label: 'Y1', value: 5, color: 'from-teal-400 to-teal-500', metric: '₹3 Cr' },
              { label: 'Y2', value: 50, color: 'from-blue-400 to-blue-500', metric: '₹28 Cr' },
              { label: 'Y3', value: 100, color: 'from-purple-400 to-purple-500', metric: '₹120 Cr' },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 flex-1">
                <span className="text-slate-700 font-black text-sm">{item.metric}</span>
                <div
                  className={`w-full bg-gradient-to-t ${item.color} rounded-t-xl shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden`}
                  style={{ height: `${item.value * 1.6}px` }}
                >
                  <div className="absolute inset-0 bg-white/10" />
                </div>
                <span className="text-slate-500 font-bold text-sm">{item.label}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );

  // ── MOAT ──────────────────────────────────────────────────────────────────
  const MoatSection = () => (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 text-purple-700 text-sm font-bold rounded-full border border-purple-200 mb-6">
            <Shield className="w-4 h-4" />
            COMPETITIVE MOATS
          </span>
          <h2 className="text-5xl font-black text-slate-900 mb-6 leading-tight">
            Why KAROBARIS{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-500">
              Cannot be Copied
            </span>
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-light">
            Our structural advantages compound with scale — making us harder to displace the bigger we grow.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Network Lock-in', description: 'Multi-sided network across citizens, collectors, and municipalities. Each side makes the other more valuable.', icon: Users, color: 'text-teal-600', bg: 'bg-teal-50', border: 'border-teal-200' },
            { title: 'Proprietary Data', description: 'India\'s first comprehensive dataset on real-time waste patterns, collection efficiency, and recycling outcomes by ward.', icon: Database, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
            { title: 'Municipal Integration', description: 'Deep API integrations with civic systems, governance infrastructure, and SBM compliance tools create high switching costs.', icon: Building2, color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
            { title: 'Political Alignment', description: 'Squarely aligned with SDGs, SBM 2.0, and government waste mandates. We ARE the compliance layer governments need.', icon: Award, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
            { title: 'Supply Chain Leverage', description: 'Direct, exclusive relationships with recyclers, manufacturers, and commodities buyers provide unique marketplace economics.', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
            { title: 'AI & Data Advantage', description: 'Continuously improving ML models for route optimization, demand forecasting, and impact prediction — trained on our proprietary data.', icon: Zap, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200' },
          ].map((moat, idx) => (
            <FadeIn key={idx} delay={idx * 80}>
              <div className={`rounded-2xl p-7 border ${moat.border} ${moat.bg} hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}>
                <div className={`inline-flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-sm mb-5`}>
                  <moat.icon className={`w-6 h-6 ${moat.color}`} />
                </div>
                <h3 className="font-black text-slate-900 text-lg mb-3">{moat.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{moat.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );

  // ── RISK ──────────────────────────────────────────────────────────────────
  const RiskSection = () => (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <span className="text-teal-600 font-bold text-sm tracking-widest uppercase">Risk Management</span>
          <h2 className="text-4xl font-black text-slate-900 mt-3">Risks & How We Handle Them</h2>
        </FadeIn>
        <div className="space-y-3 max-w-3xl mx-auto">
          {[
            { risk: 'Municipal Budget Constraints', mitigation: 'Flexible SaaS model with ROI-based contracts. Revenue-sharing on carbon credits reduces upfront costs. We can charge success fees.' },
            { risk: 'Community Adoption Barriers', mitigation: 'Gamified rewards, mobile-first UX, NGO partnerships for grassroots engagement. Incentives aligned — citizens EARN by participating.' },
            { risk: 'Regulatory & Policy Changes', mitigation: 'Active advocacy with municipal bodies. Compliance by design. We are positioned as a government implementation partner, not a disruptor.' },
            { risk: 'Competition & Replication Risk', mitigation: 'First-mover advantage, data network effects, deep municipal integration = high switching costs. The moat grows with every ward we onboard.' },
            { risk: 'Operational Complexity at Scale', mitigation: 'Phased rollout with proven playbooks per ward. Lean tech team for platform. Collector partners handle last-mile operations.' },
            { risk: 'Unit Economics Degradation', mitigation: 'Our model improves at scale — fixed-cost SaaS platform, variable-cost operations. Proven payback on CAC within 6 months.' },
          ].map((item, idx) => (
            <FadeIn key={idx} delay={idx * 50}>
              <button
                onClick={() => setExpandedRisk(expandedRisk === idx ? null : idx)}
                className="w-full bg-white border border-slate-200 rounded-2xl p-6 text-left hover:shadow-lg hover:border-teal-200 transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0" />
                    <h3 className="font-bold text-slate-900">{item.risk}</h3>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${expandedRisk === idx ? 'rotate-180' : ''}`} />
                </div>
                {expandedRisk === idx && (
                  <div className="mt-4 ml-9 pl-4 border-l-2 border-teal-200">
                    <p className="text-slate-600 text-sm leading-relaxed flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" />
                      {item.mitigation}
                    </p>
                  </div>
                )}
              </button>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );

  // ── THE ASK ───────────────────────────────────────────────────────────────
  const AskSection = () => (
    <section id="ask" className="py-28 bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 text-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-teal-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/15 text-teal-300 text-sm font-bold rounded-full border border-teal-500/30 mb-6">
            <Star className="w-4 h-4" />
            THE ASK
          </span>
          <h2 className="text-5xl font-black mb-6 leading-tight">
            Join the Mission to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">
              Clean India's Cities
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light">
            We're raising <strong className="text-white">₹4 Crore</strong> in strategic capital to launch, prove, and scale the model India desperately needs.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          <FadeIn>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-sm hover:bg-white/8 transition-colors">
              <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                <IndianRupee className="w-6 h-6 text-teal-400" />
                Funding Round: ₹4 Crore
              </h3>
              <div className="space-y-5">
                {[
                  { item: 'Product Development', pct: 35, color: 'from-teal-500 to-emerald-500' },
                  { item: 'Market Expansion & City Ops', pct: 30, color: 'from-blue-500 to-indigo-500' },
                  { item: 'Team & Talent', pct: 20, color: 'from-purple-500 to-pink-500' },
                  { item: 'Operations & Legal', pct: 15, color: 'from-amber-500 to-orange-500' },
                ].map((allocation, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-slate-300">{allocation.item}</span>
                      <span className="text-sm font-black text-white">{allocation.pct}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${allocation.color} rounded-full`}
                        style={{ width: `${allocation.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-sm">
              <h3 className="text-2xl font-black mb-8">What We're Seeking</h3>
              <div className="space-y-6">
                {[
                  {
                    icon: '💰',
                    title: 'Strategic Capital',
                    description: 'Investors aligned with sustainable development, civic tech, and India\'s urbanization story.',
                  },
                  {
                    icon: '🤝',
                    title: 'Advisory & Mentorship',
                    description: 'Experts in government relations, municipal partnerships, or waste management sector.',
                  },
                  {
                    icon: '🔗',
                    title: 'Strategic Partnerships',
                    description: 'Tech partners, municipal system integrators, ESG funds, or procurement connections.',
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="text-2xl flex-shrink-0 mt-1">{item.icon}</div>
                    <div>
                      <p className="font-bold text-white mb-1">{item.title}</p>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* CTA */}
        <FadeIn delay={100} className="text-center">
          <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">
            India generates <strong className="text-white">₹1.7 lakh metric tonnes</strong> of waste every single day.
            The window to build the infrastructure layer is now. Let's build it together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group px-10 py-4 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-black rounded-full hover:shadow-2xl hover:shadow-teal-500/40 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 text-lg">
              Download Pitch Deck
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-10 py-4 bg-white/10 text-white font-bold rounded-full border border-white/20 hover:bg-white/20 backdrop-blur-sm transition-all duration-300 text-lg">
              Schedule a Meeting
            </button>
          </div>
          <p className="mt-6 text-slate-500 text-sm">
            📬 Reach us at{' '}
            <span className="text-teal-400 font-semibold">hello@karobaris.in</span>
            {' '}· Building out of India
          </p>
        </FadeIn>
      </div>
    </section>
  );

  // ── FOOTER ────────────────────────────────────────────────────────────────
  const Footer = () => (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white text-sm font-black">K</span>
              </div>
              <span className="font-black text-white text-lg">KAROBARIS</span>
            </div>
            <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
              End-to-end waste management infrastructure for India. A structured B2G operating model — from bin to balance sheet.
            </p>
            <p className="text-teal-600 text-xs font-semibold mt-3">by NagarLoop · Civic Tech · Made in India 🇮🇳</p>
          </div>
          <div className="grid grid-cols-2 gap-12">
            <div>
              <p className="text-white font-bold text-sm mb-4">Platform</p>
              <div className="space-y-2 text-sm">
                {['Nagarik App', 'Kachra+ App', 'NagarDash', 'Marketplace'].map(item => (
                  <p key={item} className="hover:text-teal-400 cursor-pointer transition-colors">{item}</p>
                ))}
              </div>
            </div>
            <div>
              <p className="text-white font-bold text-sm mb-4">Company</p>
              <div className="space-y-2 text-sm">
                {['About Us', 'Our Mission', 'Contact', 'Privacy Policy'].map(item => (
                  <p key={item} className="hover:text-teal-400 cursor-pointer transition-colors">{item}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-600">© 2026 KAROBARIS / NagarLoop. All rights reserved.</p>
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <Leaf className="w-3 h-3 text-teal-600" />
            <span>Aligned with SDG 11, 12 & 13 · SBM 2.0 Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );

  // ── MAIN RENDER ───────────────────────────────────────────────────────────
  return (
    <div className="bg-white min-h-screen">
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          100% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          animation: marquee 20s linear infinite;
          width: max-content;
        }
      `}</style>

      <Navigation />
      <Hero />
      <AwarenessBanner />
      <ProblemSection />
      <UnitEconomicsSection />
      <GotoMarketSection />
      <MoatSection />
      <RiskSection />
      <AskSection />
      <Footer />
    </div>
  );
}
