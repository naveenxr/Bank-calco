import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function PieChartPanel({ fundData, totalPortfolio }) {
  const total = fundData.reduce((sum, f) => sum + f.value, 0);

  const chartData = {
    labels: fundData.map(f => f.label),
    datasets: [
      {
        data: fundData.map(f => f.value),
        backgroundColor: fundData.map(f => f.color),
        hoverBackgroundColor: fundData.map(f => f.colorHover || f.color),
        borderColor: '#ffffff',
        borderWidth: 3,
        hoverBorderWidth: 0,
        hoverOffset: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    cutout: '66%',
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0f2044',
        borderColor: 'rgba(184,134,42,0.4)',
        borderWidth: 1,
        titleColor: '#ffffff',
        bodyColor: 'rgba(255,255,255,0.72)',
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: ctx => {
            const pct = ctx.parsed.toFixed(1);
            const dollars = ((ctx.parsed / 100) * totalPortfolio).toLocaleString('en-US', {
              style: 'currency', currency: 'USD', maximumFractionDigits: 0,
            });
            return ` ${pct}%  ·  ${dollars}`;
          },
        },
      },
    },
    animation: {
      animateRotate: true,
      duration: 750,
      easing: 'easeInOutQuart',
    },
  };

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">Fund Allocation</div>
          <div className="card-subtitle">Portfolio distribution by asset class</div>
        </div>
        <span className="card-badge">📊 Live</span>
      </div>

      <div className="pie-wrapper">
        <Doughnut id="pie-chart-canvas" data={chartData} options={options} />
        <div className="pie-center-info">
          <div className="pie-total">
            {totalPortfolio >= 1_000_000
              ? `$${(totalPortfolio / 1_000_000).toFixed(2)}M`
              : `$${(totalPortfolio / 1000).toFixed(0)}K`}
          </div>
          <div className="pie-label">Total Portfolio</div>
        </div>
      </div>

      <div className="pie-legend">
        {fundData.map(item => {
          const pct = total > 0 ? ((item.value / total) * 100).toFixed(1) : '0.0';
          const dollarVal = ((item.value / 100) * totalPortfolio).toLocaleString('en-US', {
            style: 'currency', currency: 'USD', maximumFractionDigits: 0,
          });
          return (
            <div key={item.id} className="legend-item" id={`legend-${item.id}`}>
              <div className="legend-dot" style={{ background: item.color }} />
              <span className="legend-name">{item.label}</span>
              <div style={{ textAlign: 'right' }}>
                <div className="legend-pct">{pct}%</div>
                <div className="legend-val">{dollarVal}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
