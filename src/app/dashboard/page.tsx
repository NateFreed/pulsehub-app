'use client';

import PulseOverview from '@/components/PulseOverview';
import BusinessHealthScore from '@/components/BusinessHealthScore';
import ActivityFeed from '@/components/ActivityFeed';

const HEALTH_BREAKDOWN = [
  { label: 'Online Presence', score: 72, source: 'SitePulse', color: '#f43f5e' },
  { label: 'Lead Pipeline', score: 85, source: 'LeadPulse', color: '#22c55e' },
  { label: 'Client Satisfaction', score: 91, source: 'ReviewPulse', color: '#f59e0b' },
  { label: 'Revenue Pipeline', score: 67, source: 'ProposalPulse', color: '#8b5cf6' },
  { label: 'Billing Health', score: 78, source: 'InvoicePulse', color: '#10b981' },
  { label: 'Booking Rate', score: 82, source: 'BookPulse', color: '#f97316' },
  { label: 'Web Traffic', score: 64, source: 'AnalyticsPulse', color: '#3b82f6' },
  { label: 'Team Growth', score: 55, source: 'HirePulse', color: '#0ea5e9' },
];

const overallScore = Math.round(HEALTH_BREAKDOWN.reduce((sum, b) => sum + b.score, 0) / HEALTH_BREAKDOWN.length);

export default function DashboardPage() {
  return (
    <div className="max-w-5xl mx-auto py-8 px-4 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">PulseHub</h1>
        <p className="text-sm text-muted mt-1">Your business at a glance</p>
      </div>

      {/* Business health score */}
      <BusinessHealthScore score={overallScore} breakdown={HEALTH_BREAKDOWN} />

      {/* Product overview + Activity */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PulseOverview />
        </div>
        <div>
          <ActivityFeed />
        </div>
      </div>

      {/* Upsell banner */}
      <div className="glow-card p-6 text-center border-accent/20">
        <h3 className="text-lg font-semibold text-foreground mb-2">Unlock the full Pulse Suite</h3>
        <p className="text-sm text-muted mb-4 max-w-md mx-auto">
          Get all 12 Pulse tools for $79/mo — that&apos;s 60% less than buying individually.
          One dashboard. One login. Complete business intelligence.
        </p>
        <button className="px-6 py-3 bg-accent hover:bg-accent-light rounded-xl font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:-translate-y-0.5">
          Upgrade to Suite — $79/mo
        </button>
      </div>
    </div>
  );
}
