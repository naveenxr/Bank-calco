export default function KpiCards({ kpiData }) {
  return (
    <div className="kpi-grid">
      {kpiData.map((kpi, idx) => (
        <div
          key={kpi.id}
          id={`kpi-${kpi.id}`}
          className={`kpi-card anim-fade-up anim-delay-${idx + 1}`}
          style={{ '--kpi-accent': kpi.accentColor }}
        >
          <div className="kpi-header">
            <div className="kpi-icon" style={{ background: kpi.bg }}>
              {kpi.icon}
            </div>
            <span className={`kpi-trend ${kpi.trendDir}`}>
              {kpi.trendDir === 'up' ? '▲' : '▼'} {kpi.trend}
            </span>
          </div>
          <div className="kpi-value">{kpi.value}</div>
          <div className="kpi-label">{kpi.label}</div>
        </div>
      ))}
    </div>
  );
}
