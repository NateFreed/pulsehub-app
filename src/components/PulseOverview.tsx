'use client';

interface PulseProduct {
  name: string;
  icon: string;
  color: string;
  metric: string;
  value: string;
  trend: string;
  url: string;
  active: boolean;
}

const PULSE_PRODUCTS: PulseProduct[] = [
  { name: 'SitePulse', icon: '🌐', color: '#f43f5e', metric: 'Site Score', value: '72/100', trend: '+3 pts', url: '/sitepulse', active: true },
  { name: 'LeadPulse', icon: '🎯', color: '#22c55e', metric: 'Active Leads', value: '24', trend: '+5 this week', url: '/leadpulse', active: true },
  { name: 'ProposalPulse', icon: '📝', color: '#8b5cf6', metric: 'Pipeline', value: '$45.2K', trend: '67% accept rate', url: '/proposalpulse', active: true },
  { name: 'InvoicePulse', icon: '💰', color: '#10b981', metric: 'Outstanding', value: '$2,984', trend: '2 invoices sent', url: '/invoicepulse', active: true },
  { name: 'ClientPulse', icon: '📊', color: '#6366f1', metric: 'Active Clients', value: '8', trend: '+2 this month', url: '/clientpulse', active: true },
  { name: 'ReviewPulse', icon: '⭐', color: '#f59e0b', metric: 'Avg Rating', value: '4.6', trend: '+12 reviews', url: '/reviewpulse', active: true },
  { name: 'BookPulse', icon: '📅', color: '#f97316', metric: 'Upcoming', value: '4', trend: '3 this week', url: '/bookpulse', active: true },
  { name: 'FormPulse', icon: '📋', color: '#06b6d4', metric: 'Responses', value: '156', trend: '+23 this week', url: '/formpulse', active: true },
  { name: 'AnalyticsPulse', icon: '📈', color: '#3b82f6', metric: 'Visitors', value: '2,847', trend: '+12% vs last week', url: '/analyticspulse', active: true },
  { name: 'HirePulse', icon: '👥', color: '#0ea5e9', metric: 'Open Positions', value: '3', trend: '12 applicants', url: '/hirepulse', active: false },
  { name: 'SupportPulse', icon: '💬', color: '#14b8a6', metric: 'AI Resolution', value: '87%', trend: '+5%', url: '/supportpulse', active: false },
  { name: 'Glow', icon: '✨', color: '#ec4899', metric: 'Page Views', value: '1,234', trend: '+23% this week', url: '/glow', active: false },
];

export default function PulseOverview() {
  const activeProducts = PULSE_PRODUCTS.filter((p) => p.active);
  const inactiveProducts = PULSE_PRODUCTS.filter((p) => !p.active);

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Your Pulse Tools</h3>
      <div className="grid grid-cols-2 gap-3">
        {activeProducts.map((product) => (
          <a key={product.name} href={product.url} className="glow-card p-4 hover:-translate-y-0.5 hover:shadow-lg transition-all">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{product.icon}</span>
              <span className="text-xs font-semibold text-foreground">{product.name}</span>
            </div>
            <div className="text-xl font-bold text-foreground mb-0.5">{product.value}</div>
            <div className="text-xs text-muted">{product.metric}</div>
            <div className="text-xs mt-1" style={{ color: product.color }}>{product.trend}</div>
          </a>
        ))}
      </div>

      {inactiveProducts.length > 0 && (
        <div>
          <h4 className="text-xs text-muted/50 uppercase tracking-wider font-medium mb-2">Available Tools</h4>
          <div className="grid grid-cols-4 gap-2">
            {inactiveProducts.map((product) => (
              <a key={product.name} href={product.url} className="glow-card p-3 opacity-50 hover:opacity-100 transition-all text-center">
                <span className="text-lg block mb-1">{product.icon}</span>
                <span className="text-[10px] text-muted">{product.name}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
