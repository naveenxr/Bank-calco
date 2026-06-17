import { useState } from 'react';
import Sidebar from './components/Sidebar';
import KpiCards from './components/KpiCards';
import PieChartPanel from './components/PieChartPanel';
import FundEditor from './components/FundEditor';
import TransactionsTable from './components/TransactionsTable';
import CreditScore from './components/CreditScore';
import ExportModal from './components/ExportModal';
import {
  INITIAL_FUND_ALLOCATION,
  KPI_DATA,
  TRANSACTIONS,
  CREDIT_FACTORS,
  TOTAL_PORTFOLIO,
} from './data/financialData';

/**
 * App – root component.
 *
 * STATE ARCHITECTURE (Lifting State Up):
 *   fundData  – owned here; passed as props to PieChartPanel (read)
 *               and FundEditor (read + write via onUpdateFund callback).
 *   showExport – controls modal visibility
 */
export default function App() {
  // ── Lifted state ─────────────────────────────────────────
  const [fundData,    setFundData]    = useState(INITIAL_FUND_ALLOCATION);
  const [kpiData]                     = useState(KPI_DATA);
  const [transactions]                = useState(TRANSACTIONS);
  const [creditFactors]               = useState(CREDIT_FACTORS);
  const [showExport,  setShowExport]  = useState(false);

  // Called by FundEditor sliders → re-renders PieChartPanel
  const handleUpdateFund = (id, newValue) => {
    setFundData(prev =>
      prev.map(item => item.id === id ? { ...item, value: newValue } : item)
    );
  };

  const handleReset = () => setFundData(INITIAL_FUND_ALLOCATION);

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content">

        {/* ── Topbar ── */}
        <header className="topbar anim-fade-up">
          <div className="topbar-left">
            <div className="topbar-eyebrow">NexaBank Analytics</div>
            <h2>Financial Dashboard</h2>
            <p>Portfolio overview · June 2026 · Acc. ••••4821</p>
          </div>
          <div className="topbar-right">
            <div className="badge-live">
              <span className="live-dot" /> Live
            </div>
            <button className="btn btn-outline" id="btn-reset" onClick={handleReset}>
              ↺ Reset
            </button>
            <button
              className="btn btn-gold"
              id="btn-export"
              onClick={() => setShowExport(true)}
            >
              ↓ Export Report
            </button>
          </div>
        </header>

        {/* ── KPI Summary Cards ── */}
        <KpiCards kpiData={kpiData} />

        {/* ── Charts ── */}
        <div className="section-heading">
          <h3>Portfolio Breakdown</h3>
          <div className="section-heading-line" />
        </div>

        <div className="charts-row">
          {/* Pie chart reads lifted fundData */}
          <PieChartPanel fundData={fundData} totalPortfolio={TOTAL_PORTFOLIO} />

          {/* Editor lifts changes up → pie re-renders */}
          <FundEditor
            fundData={fundData}
            onUpdateFund={handleUpdateFund}
            totalPortfolio={TOTAL_PORTFOLIO}
          />
        </div>

        {/* ── Transactions ── */}
        <div className="section-heading">
          <h3>Recent Transactions</h3>
          <div className="section-heading-line" />
        </div>
        <TransactionsTable transactions={transactions} />

        {/* ── Bottom Row ── */}
        <div className="section-heading">
          <h3>Credit &amp; Monthly Overview</h3>
          <div className="section-heading-line" />
        </div>

        <div className="bottom-row">
          <CreditScore score={784} factors={creditFactors} />

          {/* Monthly Overview */}
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">Monthly Overview</div>
                <div className="card-subtitle">Income vs Expenses · Jun 2026</div>
              </div>
              <span className="card-badge">📅 Jun</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { label: 'Total Income',   value: '$11,698', pct: 100, color: '#1e5f4e', icon: '📥' },
                { label: 'Total Expenses', value: '$2,153',  pct: 18,  color: '#7b2034', icon: '📤' },
                { label: 'Net Savings',    value: '$9,545',  pct: 82,  color: '#1a3360', icon: '🏦' },
                { label: 'Investments',    value: '$3,198',  pct: 27,  color: '#b8862a', icon: '📈' },
              ].map(row => (
                <div key={row.label} id={`monthly-${row.label.replace(/\s/g,'').toLowerCase()}`}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 7 }}>
                    <span style={{ fontSize:13, color:'var(--text-mid)', display:'flex', gap:8, alignItems:'center' }}>
                      <span>{row.icon}</span>{row.label}
                    </span>
                    <span style={{ fontSize:14, fontWeight:700, color:'var(--navy)', fontFamily:'var(--font-serif)' }}>
                      {row.value}
                    </span>
                  </div>
                  <div style={{ height:5, background:'var(--mist)', borderRadius:3, overflow:'hidden' }}>
                    <div style={{
                      height:'100%', width:`${row.pct}%`,
                      background: row.color, borderRadius:3,
                      transition:'width 0.8s ease',
                    }} />
                  </div>
                </div>
              ))}

              {/* Live allocation summary bar – re-renders when sliders move */}
              <div style={{
                marginTop: 6,
                padding: '14px 16px',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-soft)',
                borderRadius: 'var(--r-sm)',
              }}>
                <div style={{ fontSize:11, color:'var(--text-muted)', marginBottom:10, fontWeight:600, letterSpacing:'0.5px', textTransform:'uppercase' }}>
                  Current Allocation
                </div>
                <div style={{ display:'flex', gap:3, height:7, borderRadius:4, overflow:'hidden' }}>
                  {fundData.map(f => (
                    <div
                      key={f.id}
                      title={`${f.label}: ${f.value}%`}
                      style={{
                        flex: f.value,
                        background: f.color,
                        transition: 'flex 0.45s ease',
                        minWidth: f.value > 0 ? 3 : 0,
                      }}
                    />
                  ))}
                </div>
                <div style={{ display:'flex', flexWrap:'wrap', gap:'6px 14px', marginTop:10 }}>
                  {fundData.map(f => (
                    <span key={f.id} style={{ fontSize:11, color:'var(--text-mid)', display:'flex', alignItems:'center', gap:5 }}>
                      <span style={{ width:8, height:8, borderRadius:2, background:f.color, display:'inline-block' }} />
                      {f.label} <strong style={{ color:'var(--navy)' }}>{f.value}%</strong>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Footer ── */}
        <footer style={{
          borderTop: '1px solid var(--border-soft)',
          paddingTop: 18,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 8,
        }}>
          <span style={{ fontSize:12, color:'var(--text-muted)' }}>
            © 2026 NexaBank Analytics · All data is for illustrative purposes only.
          </span>
          <span style={{ fontSize:12, color:'var(--text-muted)' }}>
            Last updated: {new Date().toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' })}
          </span>
        </footer>

      </main>

      {/* ── Export Modal (portal-level) ── */}
      {showExport && (
        <ExportModal
          onClose={() => setShowExport(false)}
          transactions={transactions}
          fundData={fundData}
          kpiData={kpiData}
        />
      )}
    </div>
  );
}
