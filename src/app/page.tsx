export default function PulseHub() {
  const products = [
    { name: 'ReviewPulse', desc: 'AI review management', color: '#f59e0b', url: 'https://reviewpulse.pages.dev', stat: '4.6★' },
    { name: 'LeadPulse', desc: 'AI lead scoring CRM', color: '#10b981', url: 'https://leadpulse.pages.dev', stat: '$45K' },
    { name: 'ProposalPulse', desc: 'AI proposal builder', color: '#f59e0b', url: 'https://proposalpulse.pages.dev', stat: '68%' },
    { name: 'ClientPulse', desc: 'Client reporting', color: '#6366f1', url: 'https://clientpulse.pages.dev', stat: '8 clients' },
    { name: 'HirePulse', desc: 'AI hiring', color: '#0ea5e9', url: 'https://hirepulse-4y4.pages.dev', stat: '2 roles' },
    { name: 'SupportPulse', desc: 'AI customer support', color: '#14b8a6', url: 'https://supportpulse.pages.dev', stat: '78% AI' },
    { name: 'SitePulse', desc: 'Website audit & SEO', color: '#f43f5e', url: 'https://sitepulse-dq3.pages.dev', stat: '82/100' },
    { name: 'Glow', desc: 'Creator monetization', color: '#ec4899', url: 'https://biolinks-a4u.pages.dev', stat: '1.2K views' },
  ];
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <h1 className="text-3xl font-bold mb-2 text-center">PulseHub</h1>
      <p className="text-zinc-500 text-center mb-8">Your Business Command Center — 8 AI-powered tools in one place</p>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
        {products.map(p => (
          <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="block bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-600 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ background: p.color }} />
                <div>
                  <h3 className="font-semibold">{p.name}</h3>
                  <p className="text-xs text-zinc-500">{p.desc}</p>
                </div>
              </div>
              <span className="text-lg font-bold">{p.stat}</span>
            </div>
          </a>
        ))}
      </div>
      <div className="text-center mt-8">
        <a href="https://pulse-suite.pages.dev" className="text-sm text-violet-400 hover:underline">View full Pulse Suite →</a>
      </div>
    </main>
  );
}
