import { useState } from 'react';

/**
 * ExportModal – lets the user export dashboard data as:
 *  - CSV  : downloads a .csv file of all transactions + KPI summary
 *  - PDF  : triggers window.print() (print styles hide non-essential UI)
 *  - JSON : downloads raw financial data as .json
 */
export default function ExportModal({ onClose, transactions, fundData, kpiData }) {
  const [selected, setSelected] = useState('csv');
  const [done, setDone] = useState(false);

  const exportOptions = [
    {
      id: 'csv',
      icon: '📄',
      name: 'CSV Spreadsheet',
      desc: 'All transactions & KPIs in Excel-compatible format',
    },
    {
      id: 'pdf',
      icon: '🖨️',
      name: 'PDF Report',
      desc: 'Print-ready dashboard report via browser print dialog',
    },
    {
      id: 'json',
      icon: '{ }',
      name: 'JSON Data',
      desc: 'Raw financial data for API or developer use',
    },
  ];

  // ─── Export handlers ───────────────────────────────────────────

  const downloadFile = (content, filename, mimeType) => {
    const blob = new Blob([content], { type: mimeType });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const exportCSV = () => {
    const date = new Date().toISOString().slice(0, 10);

    // KPI summary section
    let csv = '=== NexaBank Dashboard Export ===\r\n';
    csv += `Generated: ${new Date().toLocaleString()}\r\n\r\n`;

    csv += '--- KPI Summary ---\r\n';
    csv += 'Metric,Value,Trend\r\n';
    kpiData.forEach(k => {
      csv += `"${k.label}","${k.value}","${k.trend}"\r\n`;
    });

    csv += '\r\n--- Fund Allocation ---\r\n';
    csv += 'Asset Class,Allocation (%)\r\n';
    fundData.forEach(f => {
      csv += `"${f.label}",${f.value}\r\n`;
    });

    csv += '\r\n--- Recent Transactions ---\r\n';
    csv += 'ID,Merchant,Category,Date,Amount,Type,Status\r\n';
    transactions.forEach(t => {
      csv += `${t.id},"${t.merchant}","${t.category}","${t.date}","${t.amount}","${t.type}","${t.status}"\r\n`;
    });

    downloadFile(csv, `nexabank-report-${date}.csv`, 'text/csv;charset=utf-8;');
  };

  const exportJSON = () => {
    const date = new Date().toISOString().slice(0, 10);
    const payload = {
      exportedAt: new Date().toISOString(),
      kpi: kpiData,
      fundAllocation: fundData,
      transactions,
    };
    downloadFile(JSON.stringify(payload, null, 2), `nexabank-data-${date}.json`, 'application/json');
  };

  const exportPDF = () => {
    onClose();
    setTimeout(() => window.print(), 200);
    return;
  };

  const handleExport = () => {
    if (selected === 'csv')  exportCSV();
    else if (selected === 'json') exportJSON();
    else if (selected === 'pdf')  { exportPDF(); return; }
    setDone(true);
  };

  return (
    <div className="modal-overlay" id="export-modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" id="export-modal" role="dialog" aria-modal="true" aria-label="Export Dashboard">
        <div className="modal-header">
          <div>
            <div className="modal-title">Export Dashboard</div>
            <div className="modal-subtitle">Choose a format to download your financial report</div>
          </div>
          <button className="modal-close" id="btn-modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        {/* Format options */}
        <div className="export-options">
          {exportOptions.map(opt => (
            <div
              key={opt.id}
              id={`export-option-${opt.id}`}
              className={`export-option${selected === opt.id ? ' selected' : ''}`}
              onClick={() => { setSelected(opt.id); setDone(false); }}
              role="radio"
              aria-checked={selected === opt.id}
            >
              <div className="export-option-icon">{opt.icon}</div>
              <div className="export-option-name">{opt.name}</div>
              <div className="export-option-desc">{opt.desc}</div>
            </div>
          ))}
        </div>

        {/* Success message */}
        {done && (
          <div className="export-progress">
            ✓ Your file has been downloaded successfully!
          </div>
        )}

        {/* Actions */}
        <div className="modal-footer" style={{ marginTop: done ? 14 : 0 }}>
          <button className="btn btn-outline" id="btn-cancel-export" onClick={onClose}>Cancel</button>
          <button className="btn btn-gold" id="btn-confirm-export" onClick={handleExport}>
            {selected === 'pdf' ? '🖨️ Print PDF' : '↓ Download'}
          </button>
        </div>
      </div>
    </div>
  );
}
