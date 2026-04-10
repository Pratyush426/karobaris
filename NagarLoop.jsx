import React, { useState } from 'react';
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
} from 'lucide-react';

export default function NagarLoop() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedRisk, setExpandedRisk] = useState(null);

  // Hero Section
  const Hero = () => (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-sky-50 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-teal-100 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-sky-100 rounded-full opacity-20 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="text-center">
          <span className="inline-block px-4 py-2 bg-teal-50 text-teal-700 text-sm font-semibold rounded-full border border-teal-100 mb-6">
            Structured Waste Management
          </span>

          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            End-to-End Segregation & 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600">
              {' '}Accountability
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-bold text-teal-600 mb-4">KAROBARIS</h2>

          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-10 leading-relaxed">
            A structured B2G waste operating model that ensures segregation, enforcement, and accountability across the entire waste chain. From standardized bin sets to compartmentalized collection vehicles and integrated processing, we transform waste into sustainable value.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105">
              View Our Model
            </button>
            <button className="px-8 py-3 bg-white text-teal-600 font-semibold rounded-lg border border-teal-200 hover:bg-teal-50 transition-all duration-200">
              Join the Movement
            </button>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 flex flex-wrap justify-center gap-8 text-slate-600 text-sm">
            <div className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-teal-600" />
              <span>Segregation First</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-blue-600" />
              <span>Enforced Accountability</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-slate-600" />
              <span>SDG Aligned</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // Problem Section
  const ProblemSection = () => (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-teal-600 font-semibold text-sm tracking-wide">THE CHALLENGE</span>
          <h2 className="text-4xl font-bold text-slate-900 mt-3">Broken Waste Systems</h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Today's waste management lacks coordination, transparency, and data. This creates inefficiencies at every level.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Home,
              title: 'Households',
              description: 'No incentive or system to segregate waste properly. Manual, inefficient collection.',
              color: 'bg-blue-50 border-blue-200',
              iconColor: 'text-blue-600',
            },
            {
              icon: Truck,
              title: 'Collectors',
              description: 'Unorganized collection routes. Low margins. No traceability of materials recovered.',
              color: 'bg-amber-50 border-amber-200',
              iconColor: 'text-amber-600',
            },
            {
              icon: Building2,
              title: 'Municipalities',
              description: 'No real-time visibility into waste flow. Cannot track outcomes or accountability.',
              color: 'bg-slate-50 border-slate-200',
              iconColor: 'text-slate-600',
            },
            {
              icon: BarChart3,
              title: 'Data & Traceability',
              description: 'No unified data layer. Impossible to measure impact or optimize the system.',
              color: 'bg-teal-50 border-teal-200',
              iconColor: 'text-teal-600',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-lg border ${item.color} hover:shadow-lg transition-shadow duration-200`}
            >
              <item.icon className={`w-8 h-8 ${item.iconColor} mb-4`} />
              <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Solution Section
  const SolutionSection = () => (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-teal-600 font-semibold text-sm tracking-wide">OUR SOLUTION</span>
          <h2 className="text-4xl font-bold text-slate-900 mt-3">Three Apps, One Ecosystem</h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Purpose-built for each stakeholder, connected through a unified data layer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            {
              title: 'Nagarik App',
              subtitle: 'For Citizens',
              description:
                'Schedule pickups, track rewards, earn carbon credits. Simple, mobile-first interface.',
              benefits: ['Smart Scheduling', 'Rewards Programme', 'Impact Tracking'],
              gradient: 'from-green-500 to-teal-500',
              icon: '📱',
            },
            {
              title: 'Kachra+ App',
              subtitle: 'For Collectors',
              description:
                'Optimize routes, manage inventory, access materials marketplace. Grow your business.',
              benefits: ['Route Optimization', 'Inventory Mgmt', 'Direct Sales'],
              gradient: 'from-amber-500 to-orange-500',
              icon: '🚚',
            },
            {
              title: 'NagarDash',
              subtitle: 'For Municipalities',
              description:
                'Real-time dashboards, compliance tracking, impact metrics. Make data-driven policy.',
              benefits: ['Real-time Visibility', 'Compliance Reports', 'Policy Tools'],
              gradient: 'from-blue-500 to-indigo-500',
              icon: '📊',
            },
          ].map((product, idx) => (
            <div key={idx} className="bg-white rounded-xl p-8 border border-slate-100 hover:shadow-xl transition-shadow duration-200">
              <div className={`text-4xl mb-4 text-center py-4 bg-gradient-to-br ${product.gradient} bg-clip-text text-transparent`}>
                {product.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900">{product.title}</h3>
              <p className="text-sm text-teal-600 font-semibold mb-3">{product.subtitle}</p>
              <p className="text-slate-600 mb-6">{product.description}</p>
              <div className="space-y-2">
                {product.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-2 text-slate-700">
                    <ChevronRight className="w-4 h-4 text-teal-600" />
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Ecosystem Flow */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-12 text-white">
          <h3 className="text-2xl font-bold mb-8 text-center">The Ecosystem In Motion</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-5xl mb-4">👤</div>
              <p className="font-semibold mb-2">Citizen Segregates</p>
              <p className="text-slate-400 text-sm">Schedules pickup via app</p>
            </div>
            <div>
              <ChevronRight className="w-6 h-6 mx-auto text-teal-400 mb-4" />
              <div className="text-5xl mb-4">🚚</div>
              <p className="font-semibold mb-2">Collector Picks Up</p>
              <p className="text-slate-400 text-sm">Routes optimized, materials tracked</p>
            </div>
            <div>
              <ChevronRight className="w-6 h-6 mx-auto text-teal-400 mb-4" />
              <div className="text-5xl mb-4">🏛️</div>
              <p className="font-semibold mb-2">Municipality Monitors</p>
              <p className="text-slate-400 text-sm">Data flows to real-time dashboard</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // Business Model Section
  const BusinessModelSection = () => (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-teal-600 font-semibold text-sm tracking-wide">REVENUE STREAMS</span>
          <h2 className="text-4xl font-bold text-slate-900 mt-3">Sustainable Business Model</h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Multiple revenue streams, each aligned with stakeholder value creation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            {
              title: 'Municipal Contracts',
              amount: '60-70% ARR',
              description: 'Annual contracts with city corporations for platform licensing & waste management optimization.',
              icon: Building2,
              color: 'bg-slate-50 border-slate-200',
            },
            {
              title: 'Materials Marketplace',
              amount: '20-25% ARR',
              description: 'Commission-based platform connecting collectors with recyclers and manufacturers.',
              icon: TrendingUp,
              color: 'bg-amber-50 border-amber-200',
            },
            {
              title: 'Carbon Credits',
              amount: '10-15% ARR',
              description: 'Monetize verified waste reduction & recycling through carbon credit sales.',
              icon: Leaf,
              color: 'bg-green-50 border-green-200',
            },
          ].map((stream, idx) => (
            <div key={idx} className={`p-8 rounded-lg border ${stream.color}`}>
              <stream.icon className="w-8 h-8 text-teal-600 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">{stream.title}</h3>
              <p className="text-2xl font-bold text-teal-600 mb-4">{stream.amount}</p>
              <p className="text-slate-600 text-sm">{stream.description}</p>
            </div>
          ))}
        </div>

        {/* Unit Economics Card */}
        <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-6">Unit Economics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Average Contract', value: '₹50-100L / year' },
              { label: 'Platform Fee', value: '₹5-10L setup' },
              { label: 'CAC', value: '₹50-75K per city' },
              { label: 'LTV', value: '₹5 Cr+' },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <p className="text-teal-100 text-sm mb-2">{item.label}</p>
                <p className="text-2xl font-bold">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  // Go-to-Market Section
  const GotoMarketSection = () => (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-teal-600 font-semibold text-sm tracking-wide">EXPANSION STRATEGY</span>
          <h2 className="text-4xl font-bold text-slate-900 mt-3">Go-to-Market Timeline</h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Phased expansion across Tier-2 cities, building scale and proof of concept.
          </p>
        </div>

        <div className="space-y-8">
          {[
            {
              phase: 'Phase 1: Pilot',
              timeline: '6-12 months',
              cities: '1-2 Tier-2 cities',
              milestones: ['MVP Launch', 'Platform Stabilization', 'Proof of Concept'],
              progress: 20,
            },
            {
              phase: 'Phase 2: Expansion',
              timeline: 'Year 1-2',
              cities: '5-8 cities, 20+ wards',
              milestones: ['Team Scale-up', 'Municipal Partnerships', 'First Revenue'],
              progress: 0,
            },
            {
              phase: 'Phase 3: State-Scale',
              timeline: 'Year 2-3',
              cities: '15-18 cities',
              milestones: ['₹120 Cr ARR', 'State-level Impact', 'National Model'],
              progress: 0,
            },
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded-lg p-8 border border-slate-100">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{item.phase}</h3>
                  <p className="text-teal-600 font-semibold mt-1">{item.timeline}</p>
                </div>
                <div className="text-right mt-4 md:mt-0">
                  <p className="text-slate-600 text-sm">Target</p>
                  <p className="text-lg font-bold text-slate-900">{item.cities}</p>
                </div>
              </div>

              <div className="mb-6">
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-teal-500 to-blue-500 transition-all duration-500"
                    style={{ width: `${item.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {item.milestones.map((milestone, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full border border-teal-200"
                  >
                    {milestone}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Financials Section
  const FinancialsSection = () => (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-teal-600 font-semibold text-sm tracking-wide">FINANCIAL PROJECTIONS</span>
          <h2 className="text-4xl font-bold text-slate-900 mt-3">Growth Milestones</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { year: 'Year 1', metric: '₹2-3 Cr', label: 'Projected Revenue' },
            { year: 'Year 2', metric: '₹25-30 Cr', label: 'Projected Revenue' },
            { year: 'Year 3', metric: '₹120 Cr', label: 'ARR Target' },
          ].map((item, idx) => (
            <div key={idx} className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-8 border border-slate-200">
              <p className="text-slate-600 text-sm font-semibold before:content-['→'] before:mr-2">{item.year}</p>
              <p className="text-4xl font-bold text-teal-600 mt-3">{item.metric}</p>
              <p className="text-slate-600 text-sm mt-2">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Simple Chart */}
        <div className="bg-white border border-slate-100 rounded-lg p-8">
          <h3 className="text-lg font-bold text-slate-900 mb-8">Revenue Projection</h3>
          <div className="flex items-end justify-around h-60 gap-6">
            {[
              { label: 'Y1', value: 25, color: 'from-teal-400 to-teal-500' },
              { label: 'Y2', value: 60, color: 'from-teal-500 to-blue-500' },
              { label: 'Y3', value: 100, color: 'from-blue-500 to-blue-600' },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div
                  className={`w-16 bg-gradient-to-t ${item.color} rounded-t-lg transition-all hover:shadow-lg`}
                  style={{ height: `${item.value * 1.5}px` }}
                ></div>
                <p className="text-slate-600 font-semibold mt-4">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  // Moat Section
  const MoatSection = () => (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-teal-600 font-semibold text-sm tracking-wide">COMPETITIVE ADVANTAGE</span>
          <h2 className="text-4xl font-bold text-slate-900 mt-3">Our Moats</h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Structural advantages that become stronger with scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Network Lock-in', description: 'Multi-sided network effect across citizens, collectors, municipalities.', icon: Users },
            { title: 'Data Network Effect', description: 'Proprietary dataset on waste patterns, collection efficiency, recycling outcomes.', icon: Database },
            { title: 'Municipal Integrations', description: 'Deep API integrations with municipal systems and governance infrastructure.', icon: Building2 },
            { title: 'Political Alignment', description: 'Aligned with SDG targets and government waste management mandates.', icon: Award },
            { title: 'Supply Chain Leverage', description: 'Direct relationships with recyclers, manufacturers, and commodities buyers.', icon: TrendingUp },
            { title: 'AI & Data Advantage', description: 'ML-driven route optimization, demand forecasting, and impact prediction.', icon: Zap },
          ].map((moat, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 border border-slate-100 hover:shadow-lg transition-shadow duration-200">
              <moat.icon className="w-8 h-8 text-teal-600 mb-3" />
              <h3 className="font-semibold text-slate-900 mb-2">{moat.title}</h3>
              <p className="text-slate-600 text-sm">{moat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Risk & Mitigation Section
  const RiskSection = () => (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-teal-600 font-semibold text-sm tracking-wide">RISK MANAGEMENT</span>
          <h2 className="text-4xl font-bold text-slate-900 mt-3">Risks & Mitigation</h2>
        </div>

        <div className="space-y-4 max-w-3xl mx-auto">
          {[
            {
              risk: 'Municipal Budget Constraints',
              mitigation:
                'Flexible SaaS model with ROI-based contracts. Revenue-sharing on carbon credits reduces upfront costs.',
            },
            {
              risk: 'Community Adoption',
              mitigation:
                'Gamified rewards, mobile-first design, and partnership with NGOs for grassroots engagement.',
            },
            {
              risk: 'Regulatory Changes',
              mitigation:
                'Active advocacy with municipal bodies. Compliance by design. Positioned as government partner.',
            },
            {
              risk: 'Competition & Copycats',
              mitigation:
                'First-mover advantage, data moat, municipal switching costs, continuous innovation.',
            },
            {
              risk: 'Operational Complexity',
              mitigation:
                'Phased rollout. Expert team in waste management & civic tech. Strong partnerships with collectors.',
            },
            {
              risk: 'Unit Economics at Scale',
              mitigation:
                'Proven CAC payback. Multiple revenue streams. High-margin SaaS licensing and marketplace commissions.',
            },
          ].map((item, idx) => (
            <button
              key={idx}
              onClick={() => setExpandedRisk(expandedRisk === idx ? null : idx)}
              className="w-full bg-white border border-slate-100 rounded-lg p-6 text-left hover:shadow-lg transition-shadow duration-200"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900">{item.risk}</h3>
                    {expandedRisk === idx && (
                      <p className="text-slate-600 text-sm mt-3 leading-relaxed">{item.mitigation}</p>
                    )}
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform ${
                    expandedRisk === idx ? 'transform rotate-180' : ''
                  }`}
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );

  // The Ask Section
  const AskSection = () => (
    <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-teal-300 font-semibold text-sm tracking-wide">FUNDRAISING</span>
          <h2 className="text-4xl font-bold mt-3">The Ask</h2>
          <p className="text-slate-300 mt-4">Strategic capital to accelerate market expansion and team scale.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Investment Amount */}
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-6">Investment Size</h3>
            <div className="text-5xl font-bold text-teal-400 mb-2">₹4 Cr</div>
            <p className="text-slate-400 text-sm">Funding Round</p>

            <div className="mt-8 space-y-4">
              {[
                { item: 'Product Development', pct: 35 },
                { item: 'Market Expansion', pct: 30 },
                { item: 'Team & Talent', pct: 20 },
                { item: 'Operations & Legal', pct: 15 },
              ].map((allocation, idx) => (
                <div key={idx}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">{allocation.item}</span>
                    <span className="text-sm font-semibold text-teal-400">{allocation.pct}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-teal-500 to-blue-500"
                      style={{ width: `${allocation.pct}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* What We're Looking For */}
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-6">What We're Seeking</h3>
            <div className="space-y-4">
              {[
                {
                  title: 'Strategic Capital',
                  description: 'Investors aligned with sustainable development & civic tech mission.',
                },
                {
                  title: 'Advisor & Mentorship',
                  description: 'Govt relations, municipal partnerships, or waste management domain expertise.',
                },
                {
                  title: 'Partnerships',
                  description: 'Tech partnerships, integration with municipal systems, or procurement connections.',
                },
              ].map((item, idx) => (
                <div key={idx}>
                  <p className="font-semibold mb-1">{item.title}</p>
                  <p className="text-slate-400 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition-all duration-200 shadow-lg hover:shadow-xl">
            Download Pitch Deck
          </button>
          <button className="px-8 py-3 bg-slate-700 text-white font-semibold rounded-lg border border-slate-600 hover:bg-slate-600 transition-all duration-200">
            View Financial Model
          </button>
          <button className="px-8 py-3 bg-slate-700 text-white font-semibold rounded-lg border border-slate-600 hover:bg-slate-600 transition-all duration-200">
            Request City Rollout Plan
          </button>
        </div>
      </div>
    </section>
  );

  // Footer
  const Footer = () => (
    <footer className="bg-slate-900 text-slate-400 py-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div>
            <p className="font-bold text-white">NagarLoop</p>
            <p className="text-sm">Smart waste, smarter cities.</p>
          </div>
          <div className="flex gap-6 mt-6 md:mt-0 text-sm">
            <a href="#" className="hover:text-teal-400 transition-colors">
              About
            </a>
            <a href="#" className="hover:text-teal-400 transition-colors">
              Contact
            </a>
            <a href="#" className="hover:text-teal-400 transition-colors">
              Privacy
            </a>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-xs">
          <p>© 2026 NagarLoop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );

  // Main Navigation
  const Navigation = () => (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="font-bold text-xl text-slate-900">
          NagarLoop
          <span className="text-xs text-teal-600 ml-2">Civic Tech</span>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">
          {['Problem', 'Solution', 'Business Model', 'Team'].map((item) => (
            <a key={item} href="#" className="text-slate-600 text-sm hover:text-teal-600 transition-colors">
              {item}
            </a>
          ))}
          <button className="px-4 py-2 bg-teal-600 text-white text-sm font-semibold rounded-lg hover:bg-teal-700 transition-colors">
            Get In Touch
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 p-6 space-y-4">
          {['Problem', 'Solution', 'Business Model', 'Team'].map((item) => (
            <a key={item} href="#" className="block text-slate-600 text-sm hover:text-teal-600">
              {item}
            </a>
          ))}
          <button className="w-full px-4 py-2 bg-teal-600 text-white text-sm font-semibold rounded-lg hover:bg-teal-700">
            Get In Touch
          </button>
        </div>
      )}
    </nav>
  );

  return (
    <div className="bg-white">
      <Navigation />
      <div className="pt-16">
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <BusinessModelSection />
        <GotoMarketSection />
        <FinancialsSection />
        <MoatSection />
        <RiskSection />
        <AskSection />
        <Footer />
      </div>
    </div>
  );
}
