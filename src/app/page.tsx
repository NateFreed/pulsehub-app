import Link from 'next/link';

const PRODUCTS = [
  { name: 'ReviewPulse', desc: 'AI review management', price: '$19/mo', vs: 'BirdEye $299', color: '#f59e0b', url: 'https://reviewpulse.pages.dev' },
  { name: 'ClientPulse', desc: 'White-label client reports', price: '$29/mo', vs: 'DashThis $249', color: '#6366f1', url: 'https://clientpulse.pages.dev' },
  { name: 'LeadPulse', desc: 'AI lead scoring & CRM', price: '$19/mo', vs: 'Salesforce $75+', color: '#22c55e', url: 'https://leadpulse.pages.dev' },
  { name: 'BookPulse', desc: 'Appointment scheduling', price: '$8/mo', vs: 'Calendly $10', color: '#f97316', url: '#' },
  { name: 'ProposalPulse', desc: 'AI proposals & e-signatures', price: '$9/mo', vs: 'Proposify $49', color: '#a855f7', url: 'https://proposalpulse.pages.dev' },
  { name: 'InvoicePulse', desc: 'Invoicing for freelancers', price: '$12/mo', vs: 'FreshBooks $17', color: '#10b981', url: '#' },
  { name: 'SupportPulse', desc: 'AI customer support chatbot', price: '$29/mo', vs: 'Intercom $534+', color: '#14b8a6', url: 'https://supportpulse.pages.dev' },
  { name: 'HirePulse', desc: 'AI hiring for small teams', price: '$29/mo', vs: 'Greenhouse $500+', color: '#0ea5e9', url: 'https://hirepulse-4y4.pages.dev' },
  { name: 'SitePulse', desc: 'AI website audit & SEO', price: '$15/mo', vs: 'Semrush $139', color: '#f43f5e', url: 'https://sitepulse-dq3.pages.dev' },
  { name: 'AnalyticsPulse', desc: 'Privacy-first web analytics', price: '$9/mo', vs: 'Plausible $9', color: '#3b82f6', url: 'https://analyticspulse.pages.dev' },
  { name: 'FormPulse', desc: 'Forms & lead capture', price: '$10/mo', vs: 'Typeform $25', color: '#06b6d4', url: '#' },
  { name: 'Glow', desc: 'Creator monetization platform', price: '$9/mo', vs: 'Linktree $24', color: '#ec4899', url: 'https://biolinks-a4u.pages.dev' },
];

export default function Home() {
  return (
    <main className="flex-1 flex flex-col">
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl px-6 py-3 flex items-center justify-between">
        <span className="text-xl font-bold tracking-tight"><span className="bg-gradient-to-r from-accent-light to-accent bg-clip-text text-transparent">Pulse</span><span className="text-foreground">Hub</span></span>
        <div className="flex items-center gap-3">
          <Link href="/auth/login" className="px-4 py-2 rounded-lg text-sm font-medium text-muted hover:text-foreground transition-colors">Sign In</Link>
          <Link href="/auth/signup" className="px-5 py-2 bg-accent hover:bg-accent-light rounded-xl text-sm font-semibold text-white shadow-sm shadow-accent/20 transition-all hover:-translate-y-0.5">Get Started</Link>
        </div>
      </nav>

      <section className="flex flex-col items-center justify-center px-4 text-center relative overflow-hidden py-24">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/5 blur-[160px] pointer-events-none" />
        <div className="max-w-3xl relative z-10">
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-border bg-surface/50 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm text-muted">12 AI tools. One platform. From $79/mo.</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            <span className="text-foreground">The </span>
            <span className="bg-gradient-to-r from-accent-light via-purple-400 to-accent bg-clip-text text-transparent">Pulse</span>
            <span className="text-foreground"> Suite</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted mb-4">Everything your business needs to grow.</p>
          <p className="text-lg text-muted/60 mb-10"><span className="text-foreground font-semibold">All AI-powered. All 10x cheaper than the alternative.</span></p>
          <Link href="/auth/signup" className="px-8 py-4 bg-accent hover:bg-accent-light rounded-xl font-semibold text-lg text-white shadow-lg shadow-accent/25 transition-all hover:-translate-y-0.5">Start Free — No Credit Card</Link>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center text-sm font-semibold uppercase tracking-wider text-muted mb-12">The complete SMB toolkit</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRODUCTS.map((p) => (
              <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="glow-card p-5 flex flex-col hover:-translate-y-1 transition-all">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} />
                  <h3 className="text-base font-bold text-foreground">{p.name}</h3>
                </div>
                <p className="text-sm text-muted mb-3 flex-1">{p.desc}</p>
                <span className="text-xs text-muted"><span className="text-foreground font-semibold">{p.price}</span> vs {p.vs}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-sm font-semibold uppercase tracking-wider text-muted mb-4">Bundle & Save</h2>
          <p className="text-center text-sm text-muted/60 mb-12">Individual tools cost $197/mo total. The bundle saves you 60%.</p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="glow-card p-6">
              <h3 className="text-lg font-bold text-foreground mb-1">Starter</h3>
              <p className="text-sm text-muted mb-3">Pick any 2 tools</p>
              <p className="text-3xl font-bold text-foreground mb-4">$29<span className="text-sm text-muted font-normal">/mo</span></p>
              <Link href="/auth/signup" className="block w-full py-2.5 border border-border rounded-xl text-sm font-semibold text-center text-muted hover:text-foreground transition-all">Get Started</Link>
            </div>
            <div className="glow-card p-6 ring-2 ring-accent/30 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-accent rounded-full text-xs font-semibold text-white">Best Value</div>
              <h3 className="text-lg font-bold text-foreground mb-1">Growth</h3>
              <p className="text-sm text-muted mb-3">All 12 tools</p>
              <p className="text-3xl font-bold text-foreground mb-4">$79<span className="text-sm text-muted font-normal">/mo</span></p>
              <Link href="/auth/signup" className="block w-full py-2.5 bg-accent hover:bg-accent-light rounded-xl text-sm font-semibold text-center text-white shadow-sm shadow-accent/20 transition-all hover:-translate-y-0.5">Start Free Trial</Link>
            </div>
            <div className="glow-card p-6">
              <h3 className="text-lg font-bold text-foreground mb-1">Enterprise</h3>
              <p className="text-sm text-muted mb-3">All tools + team + priority</p>
              <p className="text-3xl font-bold text-foreground mb-4">$129<span className="text-sm text-muted font-normal">/mo</span></p>
              <Link href="/auth/signup" className="block w-full py-2.5 border border-border rounded-xl text-sm font-semibold text-center text-muted hover:text-foreground transition-all">Contact Sales</Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 px-4 text-center">
        <span className="text-xl font-bold tracking-tight"><span className="bg-gradient-to-r from-accent-light to-accent bg-clip-text text-transparent">Pulse</span><span className="text-foreground">Hub</span></span>
        <p className="text-sm text-muted mt-2">AI-powered tools for businesses that want to grow.</p>
      </footer>
    </main>
  );
}
