export default function CreditScore({ score = 784, factors }) {
  const radius = 80;
  const cx = 100, cy = 100;
  const strokeWidth = 11;

  const clampedScore = Math.min(850, Math.max(300, score));
  const pct   = (clampedScore - 300) / (850 - 300);
  const angle = pct * 180;

  const toRad = deg => (deg - 180) * (Math.PI / 180);
  const arcX  = deg => cx + radius * Math.cos(toRad(deg));
  const arcY  = deg => cy + radius * Math.sin(toRad(deg));

  const lgFlag   = angle > 90 ? 1 : 0;
  const fillPath = `M ${cx - radius} ${cy} A ${radius} ${radius} 0 ${lgFlag} 1 ${arcX(angle)} ${arcY(angle)}`;
  const bgPath   = `M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`;

  const scoreColor = clampedScore >= 750 ? '#1e5f4e'
    : clampedScore >= 650 ? '#b8862a'
    : '#7b2034';

  const scoreTag = clampedScore >= 750 ? 'Excellent'
    : clampedScore >= 650 ? 'Good'
    : 'Fair';

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">Credit Score</div>
          <div className="card-subtitle">CIBIL / Equifax composite</div>
        </div>
        <span className="card-badge">💎 Premium</span>
      </div>

      <div className="credit-score-display">
        {/* SVG gauge */}
        <div className="gauge-wrapper">
          <svg className="gauge-svg" viewBox="0 0 200 110">
            {/* Zones */}
            {[
              { from:  0, to:  60, color: 'rgba(123,32,52,0.18)'  },
              { from: 60, to: 110, color: 'rgba(184,134,42,0.18)' },
              { from:110, to: 180, color: 'rgba(30,95,78,0.18)'   },
            ].map((z, i) => {
              const zFlag = (z.to - z.from) > 90 ? 1 : 0;
              const zPath = `M ${arcX(z.from)} ${arcY(z.from)} A ${radius} ${radius} 0 ${zFlag} 1 ${arcX(z.to)} ${arcY(z.to)}`;
              return <path key={i} d={zPath} fill="none" stroke={z.color} strokeWidth={strokeWidth + 5} />;
            })}
            {/* BG track */}
            <path d={bgPath} fill="none" stroke="#e2ddd5" strokeWidth={strokeWidth} strokeLinecap="round" />
            {/* Fill arc */}
            <path d={fillPath} fill="none" stroke={scoreColor} strokeWidth={strokeWidth} strokeLinecap="round"
              style={{ filter:`drop-shadow(0 0 4px ${scoreColor}66)` }}
            />
            {/* Tip dot */}
            <circle cx={arcX(angle)} cy={arcY(angle)} r={6} fill={scoreColor}
              style={{ filter:`drop-shadow(0 0 6px ${scoreColor})` }}
            />
            {/* Range labels */}
            <text x={cx - radius - 4} y={cy + 18} fontSize={9} fill="#7a8ba4" textAnchor="middle">300</text>
            <text x={cx + radius + 4} y={cy + 18} fontSize={9} fill="#7a8ba4" textAnchor="middle">850</text>
          </svg>

          <div className="gauge-label">
            <div className="score-num" style={{ color: scoreColor }}>{clampedScore}</div>
            <div className="score-tag" style={{ color: scoreColor }}>{scoreTag}</div>
          </div>
        </div>

        {/* Factor breakdown */}
        <div className="credit-factors">
          {factors.map(f => (
            <div key={f.label} className="factor-item"
              id={`factor-${f.label.replace(/\s/g,'-').toLowerCase()}`}>
              <div className="factor-label">{f.label}</div>
              <div className="factor-bar-bg">
                <div className="factor-bar-fill"
                  style={{ width:`${f.value}%`, background: f.color }} />
              </div>
              <div className="factor-val" style={{ color: f.color }}>{f.value}/100</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
