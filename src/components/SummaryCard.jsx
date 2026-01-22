import { formatCurrency } from '../utils/format'

const SummaryCard = ({ totalSpent, transactionCount, averageSpend, topCategory }) => {
  return (
    <div className="panel__content">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Totals</p>
          <h2 className="panel__title">Balance snapshot</h2>
        </div>
        <span className="panel__helper">Updated with every entry.</span>
      </div>
      <div className="summary-grid">
        <div className="summary-metric" style={{ '--index': 0 }}>
          <span className="summary-label">Total spent</span>
          <span className="summary-value">{formatCurrency(totalSpent)}</span>
        </div>
        <div className="summary-metric" style={{ '--index': 1 }}>
          <span className="summary-label">Transactions</span>
          <span className="summary-value">{transactionCount}</span>
        </div>
        <div className="summary-metric" style={{ '--index': 2 }}>
          <span className="summary-label">Avg. transaction</span>
          <span className="summary-value">{formatCurrency(averageSpend)}</span>
        </div>
        <div className="summary-metric summary-metric--wide" style={{ '--index': 3 }}>
          <span className="summary-label">Top category</span>
          {topCategory ? (
            <div className="summary-row">
              <span
                className="color-dot"
                style={{ backgroundColor: topCategory.color }}
              />
              <span className="summary-value">{topCategory.label}</span>
              <span className="summary-subvalue">
                {formatCurrency(topCategory.total)}
              </span>
            </div>
          ) : (
            <span className="summary-empty">Add an expense to surface trends.</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default SummaryCard
