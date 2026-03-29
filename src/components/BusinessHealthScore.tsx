'use client';

interface HealthScoreProps {
  score: number;
  breakdown: {
    label: string;
    score: number;
    source: string;
    color: string;
  }[];
}

function getHealthColor(score: number): string {
  if (score >= 80) return '#34d399';
  if (score >= 60) return '#fbbf24';
  if (score >= 40) return '#f97316';
  return '#ef4444';
}

function getHealthLabel(score: number): string {
  if (score >= 80) return 'Thriving';
  if (score >= 60) return 'Growing';
  if (score >= 40) return 'Needs Attention';
  return 'At Risk';
}

export default function BusinessHealthScore({ score, breakdown }: HealthScoreProps) {
  const color = getHealthColor(score);
  const circumference = 2 * Math.PI * 80;
  const arcLength = circumference * 0.75;
  const offset = arcLength * (1 - score / 100);

  return (
    <div className="glow-card p-6">
      <div className="flex items-center gap-8">
        {/* Score gauge */}
        <div className="relative w-44 h-44 flex-shrink-0">
          <svg className="w-full h-full" viewBox="0 0 180 180">
            <circle cx="90" cy="90" r="80" fill="none" stroke="var(--border)" strokeWidth="8"
              strokeDasharray={`${arcLength} ${circumference}`} strokeLinecap="round"
              transform="rotate(135 90 90)" />
            <circle cx="90" cy="90" r="80" fill="none" stroke={color} strokeWidth="8"
              strokeDasharray={`${arcLength} ${circumference}`} strokeDashoffset={offset}
              strokeLinecap="round" transform="rotate(135 90 90)"
              style={{ transition: 'stroke-dashoffset 1s ease-out' }} />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-foreground">{score}</span>
            <span className="text-xs text-muted">{getHealthLabel(score)}</span>
          </div>
        </div>

        {/* Breakdown */}
        <div className="flex-1 space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Business Health</h3>
          {breakdown.map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-foreground/80">{item.label}</span>
                  <span className="text-xs font-medium" style={{ color: item.color }}>{item.score}</span>
                </div>
                <div className="w-full h-1.5 bg-gray-800 rounded-full">
                  <div className="h-full rounded-full" style={{ width: `${item.score}%`, backgroundColor: item.color, transition: 'width 0.8s' }} />
                </div>
              </div>
              <span className="text-[10px] text-muted/50 w-20 text-right">{item.source}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
