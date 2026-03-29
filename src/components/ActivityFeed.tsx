'use client';

interface ActivityItem {
  id: string;
  product: string;
  productColor: string;
  icon: string;
  message: string;
  time: string;
}

const MOCK_ACTIVITY: ActivityItem[] = [
  { id: '1', product: 'ReviewPulse', productColor: '#f59e0b', icon: '⭐', message: 'New 5-star review on Google from Sarah M.', time: '2 min ago' },
  { id: '2', product: 'LeadPulse', productColor: '#22c55e', icon: '🎯', message: 'Lead "Mike Chen" scored 92 — Hot lead', time: '15 min ago' },
  { id: '3', product: 'ProposalPulse', productColor: '#f59e0b', icon: '✅', message: 'Proposal "Website Redesign" was accepted ($6,500)', time: '1h ago' },
  { id: '4', product: 'SitePulse', productColor: '#f43f5e', icon: '⚠️', message: 'Site score dropped to 68 — SSL certificate expiring', time: '3h ago' },
  { id: '5', product: 'SupportPulse', productColor: '#14b8a6', icon: '💬', message: 'AI resolved 3 support tickets automatically', time: '5h ago' },
  { id: '6', product: 'HirePulse', productColor: '#0ea5e9', icon: '👤', message: '4 new applications for "Frontend Developer"', time: '1d ago' },
];

export default function ActivityFeed() {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted mb-3">Recent Activity</h3>
      <div className="glow-card divide-y divide-gray-800">
        {MOCK_ACTIVITY.map((item) => (
          <div key={item.id} className="px-4 py-3 flex items-start gap-3">
            <span className="text-sm mt-0.5">{item.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground/80">{item.message}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full" style={{ backgroundColor: `${item.productColor}20`, color: item.productColor }}>
                  {item.product}
                </span>
                <span className="text-xs text-muted">{item.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
