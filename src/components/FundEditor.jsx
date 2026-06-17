export default function FundEditor({ fundData, onUpdateFund, totalPortfolio }) {
  const total = fundData.reduce((sum, f) => sum + f.value, 0);
  const isOver  = total > 100;
  const isUnder = total < 100;

  const handleSlider = (id, val) => onUpdateFund(id, Number(val));

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">Adjust Allocation</div>
          <div className="card-subtitle">Drag sliders — chart updates live</div>
        </div>
        <span className="card-badge">🎛️ Interactive</span>
      </div>

      <div className="fund-editor">
        {fundData.map(item => {
          const dollarVal = ((item.value / 100) * totalPortfolio).toLocaleString('en-US', {
            style: 'currency', currency: 'USD', maximumFractionDigits: 0,
          });

          const trackBg = `linear-gradient(to right, ${item.color} 0%, ${item.color} ${item.value}%, #e2ddd5 ${item.value}%, #e2ddd5 100%)`;

          return (
            <div key={item.id} className="fund-row" id={`fund-row-${item.id}`}>
              <div className="fund-row-header">
                <div className="fund-row-name">
                  <div className="fund-dot" style={{ background: item.color }} />
                  {item.label}
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="fund-pct">{item.value}%</div>
                  <div className="fund-amount">{dollarVal}</div>
                </div>
              </div>
              <input
                id={`slider-${item.id}`}
                type="range"
                min={0}
                max={100}
                value={item.value}
                onChange={e => handleSlider(item.id, e.target.value)}
                style={{ background: trackBg }}
                aria-label={`${item.label} allocation percentage`}
              />
            </div>
          );
        })}

        {/* Total */}
        <div className="fund-total-bar">
          <div className="fund-total-left">
            Total Allocated
            {isOver  && <span style={{ color:'#7b2034', marginLeft:8, fontSize:11 }}>⚠ Exceeds 100%</span>}
            {isUnder && <span style={{ color:'#b8862a', marginLeft:8, fontSize:11 }}>⚠ Under-allocated</span>}
          </div>
          <div className={`fund-total-val ${isOver ? 'over' : 'ok'}`}>{total}%</div>
        </div>
      </div>
    </div>
  );
}
