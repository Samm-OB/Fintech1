import { useState } from 'react'
import { Link } from 'react-router-dom'
import useScrollReveal from '../hooks/useScrollReveal'

const ArrowRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const Check = ({ color = '#00D4AA' }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
    <path d="M2 7l3.5 3.5L12 3" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

/* ── Tab data ── */
const TABS = [
  {
    id: 'payments', label: 'Payments', icon: '→', accent: '#00D4AA',
    headline: 'Move money at the speed of thought.',
    sub: 'Send, receive, and settle across borders instantly. Our payment rails connect 150+ countries with real-time FX and zero surprise fees.',
    feats: ['Instant cross-border settlement', 'Real-time FX rates', '40+ funding methods', 'Scheduled & recurring transfers', 'Multi-currency accounts', 'Fraud detection built-in'],
    mockup: 'payments',
  },
  {
    id: 'savings', label: 'Savings', icon: '◎', accent: '#C8A84B',
    headline: 'Save smart. Earn more.',
    sub: "Automated saving rules and AI-optimised yield accounts deliver up to 6.5% APY. Your money grows even when you're not watching.",
    feats: ['Up to 6.5% APY yield accounts', 'Automated savings rules', 'Round-up micro-savings', 'Goal tracking & forecasts', 'FDIC-backed protection', 'Instant access to funds'],
    mockup: 'savings',
  },
  {
    id: 'invest', label: 'Investments', icon: '◇', accent: '#8B8FFF',
    headline: 'Invest globally from one screen.',
    sub: 'Stocks, ETFs, crypto, and commodities — curated for every risk appetite. Real-time data and fractional investing from as little as $1.',
    feats: ['Global stocks & ETFs', 'Crypto (100+ assets)', 'Fractional shares from $1', 'AI-powered rebalancing', 'Real-time market data', 'Tax-loss harvesting'],
    mockup: 'invest',
  },
  {
    id: 'business', label: 'Business', icon: '≡', accent: '#7EC8E3',
    headline: 'The financial OS for your team.',
    sub: 'Payroll, invoicing, expense management, and multi-currency treasury — everything a modern business needs, in one dashboard.',
    feats: ['Global payroll in 80+ currencies', 'Smart invoicing & collections', 'Expense cards & controls', 'Multi-user access roles', 'Accounting integrations', 'Real-time cashflow analytics'],
    mockup: 'business',
  },
]

/* ── CSS Mockups ── */
function PaymentsMockup({ accent }) {
  return (
    <div className="glass-card rounded-2xl p-6 max-w-sm w-full">
      <div style={{ fontSize: '0.75rem', color: '#4A5168', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>Send Money</div>
      {[{ flag: 'US', curr: 'USD', val: '5,000.00', label: 'From' }, { flag: 'NG', curr: 'NGN', val: '7,800,000', label: 'To' }].map((row, i) => (
        <div key={i}>
          <div className="flex items-center gap-3 p-3 rounded-xl"
               style={{ background: i === 1 ? `${accent}09` : 'rgba(255,255,255,0.03)', border: `1px solid ${i === 1 ? `${accent}20` : 'rgba(255,255,255,0.05)'}` }}>
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
                 style={{ background: `${accent}18`, color: accent }}>{row.flag}</div>
            <div>
              <div style={{ fontSize: '0.7rem', color: '#4A5168' }}>{row.label}</div>
              <div style={{ fontSize: '0.9rem', color: '#F7F2EC', fontFamily: 'DM Sans' }}>{row.curr} · {row.val}</div>
            </div>
          </div>
          {i === 0 && <div className="flex justify-center my-2" style={{ color: accent, fontSize: '1.2rem' }}>⇅</div>}
        </div>
      ))}
      <div className="flex items-center justify-between mt-3 mb-4 px-1">
        <span style={{ fontSize: '0.75rem', color: '#4A5168' }}>Rate: 1 USD = 1,560 NGN</span>
        <span style={{ fontSize: '0.72rem', color: accent, fontWeight: 500 }}>Best rate ✓</span>
      </div>
      <div className="btn-gold w-full justify-center text-sm" style={{ padding: '0.75rem', cursor: 'default', background: `linear-gradient(135deg,${accent},${accent}cc)`, color: '#07080F' }}>
        Send Now →
      </div>
    </div>
  )
}

function SavingsMockup({ accent }) {
  const goals = [{ name: 'Emergency Fund', pct: 78, saved: '$7,800', target: '$10,000' }, { name: 'Dream Holiday', pct: 45, saved: '$2,250', target: '$5,000' }]
  return (
    <div className="glass-card rounded-2xl p-6 max-w-sm w-full">
      <div className="flex items-center justify-between mb-5">
        <div style={{ fontSize: '0.75rem', color: '#4A5168', textTransform: 'uppercase', letterSpacing: '1px' }}>Savings Overview</div>
        <span style={{ fontSize: '0.75rem', color: accent, fontWeight: 600 }}>6.5% APY</span>
      </div>
      <div style={{ fontFamily: 'Cormorant,serif', fontSize: '2.5rem', color: '#F7F2EC', lineHeight: 1 }}>$18,450</div>
      <div style={{ fontSize: '0.72rem', color: '#4A5168', marginTop: '2px', marginBottom: '20px' }}>Total Saved</div>
      {goals.map((g, i) => (
        <div key={i} className="mb-4">
          <div className="flex justify-between mb-1.5">
            <span style={{ fontSize: '0.8rem', color: '#F7F2EC' }}>{g.name}</span>
            <span style={{ fontSize: '0.75rem', color: '#9BA3BB' }}>{g.saved} / {g.target}</span>
          </div>
          <div className="w-full h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <div className="h-full rounded-full transition-all duration-700"
                 style={{ width: `${g.pct}%`, background: `linear-gradient(to right,${accent},${accent}99)` }} />
          </div>
          <div style={{ fontSize: '0.68rem', color: accent, textAlign: 'right', marginTop: '3px' }}>{g.pct}%</div>
        </div>
      ))}
    </div>
  )
}

function InvestMockup({ accent }) {
  const stocks = [{ sym: 'AAPL', name: 'Apple', val: '$4,200', chg: '+2.3%', up: true }, { sym: 'BTC', name: 'Bitcoin', val: '$6,100', chg: '+8.1%', up: true }, { sym: 'TSLA', name: 'Tesla', val: '$1,800', chg: '-1.4%', up: false }]
  return (
    <div className="glass-card rounded-2xl p-6 max-w-sm w-full">
      <div className="flex justify-between items-center mb-5">
        <div style={{ fontSize: '0.75rem', color: '#4A5168', textTransform: 'uppercase', letterSpacing: '1px' }}>Portfolio</div>
        <span style={{ color: '#00D4AA', fontSize: '0.78rem', fontWeight: 600 }}>↑ +24.8% all time</span>
      </div>
      <div style={{ fontFamily: 'Cormorant,serif', fontSize: '2.5rem', color: '#F7F2EC', lineHeight: 1, marginBottom: '4px' }}>$12,100</div>
      <div className="flex gap-1 mb-5" style={{ height: '36px', alignItems: 'flex-end' }}>
        {[40,55,48,70,62,82,68,78,88,95].map((h,i) => (
          <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i >= 7 ? `linear-gradient(to top,${accent},${accent}44)` : 'rgba(255,255,255,0.06)' }} />
        ))}
      </div>
      {stocks.map((s,i) => (
        <div key={i} className="flex items-center justify-between py-2.5" style={{ borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                 style={{ background: `${accent}14`, color: accent }}>{s.sym}</div>
            <div style={{ fontSize: '0.82rem', color: '#F7F2EC' }}>{s.name}</div>
          </div>
          <div className="text-right">
            <div style={{ fontSize: '0.82rem', color: '#F7F2EC' }}>{s.val}</div>
            <div style={{ fontSize: '0.7rem', color: s.up ? '#00D4AA' : '#FF7B6B' }}>{s.chg}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

function BusinessMockup({ accent }) {
  const items = [{ name: 'Product Design', amt: '$4,200', status: 'Paid', c: '#00D4AA' }, { name: 'Dev Sprint #4', amt: '$8,500', status: 'Pending', c: '#C8A84B' }, { name: 'Marketing Q3', amt: '$2,800', status: 'Draft', c: '#4A5168' }]
  return (
    <div className="glass-card rounded-2xl p-6 max-w-sm w-full">
      <div className="flex justify-between items-center mb-5">
        <div style={{ fontSize: '0.75rem', color: '#4A5168', textTransform: 'uppercase', letterSpacing: '1px' }}>Invoices</div>
        <span className="tag" style={{ background: `${accent}12`, color: accent, border: `1px solid ${accent}22`, fontSize: '0.65rem' }}>3 pending</span>
      </div>
      {items.map((it, i) => (
        <div key={i} className="flex items-center justify-between py-3" style={{ borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
          <div>
            <div style={{ fontSize: '0.82rem', color: '#F7F2EC', marginBottom: '2px' }}>{it.name}</div>
            <span style={{ fontSize: '0.68rem', padding: '2px 8px', borderRadius: '9999px', background: `${it.c}14`, color: it.c, border: `1px solid ${it.c}22` }}>{it.status}</span>
          </div>
          <div style={{ fontFamily: 'Cormorant,serif', fontSize: '1.1rem', color: '#F7F2EC' }}>{it.amt}</div>
        </div>
      ))}
      <div className="mt-4 p-3 rounded-xl flex items-center justify-between"
           style={{ background: `${accent}08`, border: `1px solid ${accent}18` }}>
        <span style={{ fontSize: '0.8rem', color: '#9BA3BB' }}>Monthly revenue</span>
        <span style={{ fontFamily: 'Cormorant,serif', fontSize: '1.3rem', color: accent }}>$42,300</span>
      </div>
    </div>
  )
}

const MOCKUPS = { payments: PaymentsMockup, savings: SavingsMockup, invest: InvestMockup, business: BusinessMockup }

/* ── Integration logos (text-based) ── */
const INTEGRATIONS = ['Stripe', 'Plaid', 'Salesforce', 'QuickBooks', 'Zapier', 'Slack', 'Shopify', 'HubSpot', 'Xero', 'NetSuite', 'SAP', 'Oracle']

const ALL_FEATURES = [
  { icon: '🔐', title: 'Bank-grade Security', desc: 'AES-256 encryption, biometric auth, and 24/7 fraud monitoring.' },
  { icon: '⚡', title: 'Sub-2s Settlement', desc: 'Real-time payment rails across every supported currency.' },
  { icon: '🌐', title: '150+ Countries', desc: 'Operate globally with localised compliance in every market.' },
  { icon: '🤖', title: 'AI Automation', desc: 'Smart rules that execute your financial decisions automatically.' },
  { icon: '📊', title: 'Live Analytics', desc: 'Real-time dashboards, custom reports, and data exports.' },
  { icon: '🔌', title: 'Developer API', desc: 'RESTful API with 500+ endpoints, webhooks, and SDK libraries.' },
]

/* ══════════════════════════════════════════════ */
export default function Features() {
  const [tab, setTab] = useState(0)
  const [heroRef, heroVis] = useScrollReveal({ threshold: 0.05 })
  const [tabRef, tabVis] = useScrollReveal()
  const [intRef, intVis] = useScrollReveal()
  const [allRef, allVis] = useScrollReveal()
  const [apiRef, apiVis] = useScrollReveal()
  const [ctaRef, ctaVis] = useScrollReveal()

  const active = TABS[tab]
  const MockupComp = MOCKUPS[active.mockup]

  return (
    <main>
      {/* ── Page Hero ── */}
      <section ref={heroRef} className="relative pt-28 pb-20 overflow-hidden grid-bg">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 0%,rgba(200,168,75,0.06),transparent)' }} />
        <div className="container-site relative z-10">
          <div className={`max-w-3xl reveal ${heroVis ? 'visible' : ''}`}>
            <div className="eyebrow mb-5">Platform Features</div>
            <h1 className="font-display display-lg mb-6" style={{ color: '#F7F2EC' }}>
              Every tool,<br/><span className="shimmer-text">one platform.</span>
            </h1>
            <p className="body-lg max-w-lg" style={{ color: '#9BA3BB' }}>
              From instant cross-border payments to AI-powered investment management —
              Fintech Temp1 gives you every financial superpower in a single, elegant interface.
            </p>
          </div>
        </div>
      </section>

      {/* ── Feature Tabs ── */}
      <section ref={tabRef} className="py-20">
        <div className="container-site">
          {/* Tab bar */}
          <div className={`flex flex-wrap gap-2 mb-12 reveal ${tabVis ? 'visible' : ''}`}>
            {TABS.map((t, i) => (
              <button key={t.id} className={`tab-btn ${tab === i ? 'active' : ''}`}
                      onClick={() => setTab(i)}>
                <span style={{ marginRight: '6px' }}>{t.icon}</span>
                {t.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center reveal ${tabVis ? 'visible' : ''}`}
               key={tab}>
            {/* Text */}
            <div>
              <span className="tag mb-5 inline-flex" style={{ background: `${active.accent}12`, color: active.accent, border: `1px solid ${active.accent}22` }}>
                {active.label}
              </span>
              <h2 className="font-display display-sm mb-5" style={{ color: '#F7F2EC' }}>
                {active.headline}
              </h2>
              <p className="mb-8" style={{ color: '#9BA3BB', lineHeight: 1.7, fontSize: '1rem' }}>
                {active.sub}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {active.feats.map(f => (
                  <li key={f} className="flex items-center gap-3">
                    <Check color={active.accent} />
                    <span style={{ color: '#9BA3BB', fontSize: '0.9rem' }}>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="flex gap-3 mt-8">
                <Link to="/about" className="btn-gold" style={{ background: `linear-gradient(135deg,${active.accent},${active.accent}cc)`, color: '#07080F' }}>
                  Explore {active.label} <ArrowRight />
                </Link>
              </div>
            </div>
            {/* Mockup */}
            <div className="flex justify-center lg:justify-end animate-float">
              <MockupComp accent={active.accent} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Integration Marquee ── */}
      <section ref={intRef} style={{ borderTop: '1px solid rgba(200,168,75,0.06)', borderBottom: '1px solid rgba(200,168,75,0.06)', background: 'rgba(13,15,26,0.5)' }} className="py-12">
        <div className={`container-site text-center mb-8 reveal ${intVis ? 'visible' : ''}`}>
          <div className="eyebrow">Integrations</div>
          <p className="mt-2" style={{ color: '#4A5168', fontSize: '0.85rem' }}>Connects seamlessly with your existing tools</p>
        </div>
        <div className="marquee-wrap">
          <div className="marquee-track marquee-track-left flex items-center">
            {[...INTEGRATIONS, ...INTEGRATIONS].map((name, i) => (
              <div key={i} className="mx-6 flex-shrink-0 px-5 py-2.5 rounded-lg"
                   style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <span style={{ fontFamily: 'DM Sans', fontSize: '0.875rem', fontWeight: 500, color: '#4A5168', whiteSpace: 'nowrap' }}>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── All Features Grid ── */}
      <section ref={allRef} className="py-28">
        <div className="container-site">
          <div className={`text-center max-w-2xl mx-auto mb-16 reveal ${allVis ? 'visible' : ''}`}>
            <div className="eyebrow mb-4">Platform Capabilities</div>
            <h2 className="font-display display-md" style={{ color: '#F7F2EC' }}>
              Built for the<br/><span className="shimmer-text">modern economy.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ALL_FEATURES.map((f, i) => (
              <div key={i} className={`glass-card rounded-2xl p-6 reveal delay-${i + 1} ${allVis ? 'visible' : ''}`}>
                <div className="text-2xl mb-4">{f.icon}</div>
                <h3 className="font-display text-xl mb-2" style={{ color: '#F7F2EC' }}>{f.title}</h3>
                <p style={{ color: '#9BA3BB', fontSize: '0.875rem', lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── API Preview ── */}
      <section ref={apiRef} className="py-20" style={{ background: 'rgba(13,15,26,0.5)' }}>
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className={`reveal ${apiVis ? 'visible' : ''}`}>
              <div className="eyebrow mb-4">Developer-First</div>
              <h2 className="font-display display-sm mb-5" style={{ color: '#F7F2EC' }}>
                Integrate in<br/>minutes, not months.
              </h2>
              <p className="mb-6" style={{ color: '#9BA3BB', lineHeight: 1.7 }}>
                RESTful API, webhooks, and SDK libraries for every major language.
                Full sandbox environment included. Go from zero to first transaction in under 15 minutes.
              </p>
              <a href="#" className="btn-ghost">View API Docs →</a>
            </div>
            <div className={`reveal delay-2 ${apiVis ? 'visible' : ''}`}>
              <div className="code-block">
                <div className="flex items-center gap-2 mb-4">
                  {['#FF5F57','#FEBC2E','#28C840'].map((c,i) => <div key={i} className="w-3 h-3 rounded-full" style={{ background: c }} />)}
                </div>
                <div style={{ color: '#4A5168' }}>// Send a payment — 6 lines of code</div>
                <br/>
                <div><span style={{ color: '#C8A84B' }}>const</span><span style={{ color: '#F7F2EC' }}> ft1 </span><span style={{ color: '#00D4AA' }}>=</span><span style={{ color: '#F7F2EC' }}> require(</span><span style={{ color: '#B4E096' }}>'fintech-temp1'</span><span style={{ color: '#F7F2EC' }}>);</span></div>
                <br/>
                <div><span style={{ color: '#C8A84B' }}>const</span><span style={{ color: '#F7F2EC' }}> result </span><span style={{ color: '#00D4AA' }}>=</span><span style={{ color: '#C8A84B' }}> await</span><span style={{ color: '#F7F2EC' }}> ft1.payments</span></div>
                <div style={{ paddingLeft: '1.5rem' }}><span style={{ color: '#F7F2EC' }}>.send({'{'}</span></div>
                <div style={{ paddingLeft: '3rem' }}><span style={{ color: '#7EC8E3' }}>amount</span><span style={{ color: '#F7F2EC' }}>: </span><span style={{ color: '#B4E096' }}>5000</span><span style={{ color: '#4A5168' }}>,         // USD</span></div>
                <div style={{ paddingLeft: '3rem' }}><span style={{ color: '#7EC8E3' }}>to</span><span style={{ color: '#F7F2EC' }}>: </span><span style={{ color: '#B4E096' }}>'recipient@email.com'</span><span style={{ color: '#F7F2EC' }}>,</span></div>
                <div style={{ paddingLeft: '3rem' }}><span style={{ color: '#7EC8E3' }}>currency</span><span style={{ color: '#F7F2EC' }}>: </span><span style={{ color: '#B4E096' }}>'NGN'</span></div>
                <div style={{ paddingLeft: '1.5rem' }}><span style={{ color: '#F7F2EC' }}>{'}'});</span></div>
                <br/>
                <div><span style={{ color: '#4A5168' }}>// result.status → "settled" in &lt; 2s</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section ref={ctaRef} className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%,rgba(200,168,75,0.05),transparent)' }} />
        <div className={`container-site text-center relative z-10 reveal ${ctaVis ? 'visible' : ''}`}>
          <div className="eyebrow mb-5">Get Access</div>
          <h2 className="font-display display-md mb-6" style={{ color: '#F7F2EC' }}>
            Ready to build the<br/><span className="shimmer-text">future of finance?</span>
          </h2>
          <div className="flex flex-wrap gap-4 justify-center mt-8">
            <Link to="/about" className="btn-gold" style={{ padding: '1rem 2.5rem' }}>
              Get Started Free <ArrowRight />
            </Link>
            <a href="#" className="btn-ghost" style={{ padding: '1rem 2.5rem' }}>Talk to Sales</a>
          </div>
        </div>
      </section>
    </main>
  )
}