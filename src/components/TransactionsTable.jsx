// Transactions table component
export default function TransactionsTable({ transactions }) {
  return (
    <div className="card transactions-row">
      <div className="card-header">
        <div>
          <div className="card-title">Recent Transactions</div>
          <div className="card-subtitle">Last 30 days activity</div>
        </div>
        <button className="btn btn-outline" id="btn-view-all">View All</button>
      </div>

      <div className="table-wrap">
        <table id="transactions-table">
          <thead>
            <tr>
              <th>Merchant</th>
              <th>Category</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(tx => (
              <tr key={tx.id} id={`tx-row-${tx.id}`}>
                <td>
                  <div className="tx-merchant">
                    <div className="tx-icon" style={{ background: tx.catBg }}>
                      {tx.icon}
                    </div>
                    <div>
                      <div className="tx-name">{tx.merchant}</div>
                      <div className="tx-date">{tx.date}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span
                    className="tx-category"
                    style={{ background: tx.catBg, color: tx.catColor }}
                  >
                    {tx.category}
                  </span>
                </td>
                <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{tx.date}</td>
                <td>
                  <span className={`tx-amount ${tx.type}`}>{tx.amount}</span>
                </td>
                <td>
                  <span className={`tx-status ${tx.status}`}>
                    {tx.status === 'completed' && '✓'}
                    {tx.status === 'pending'   && '⏳'}
                    {tx.status === 'failed'    && '✕'}
                    {' '}{tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
