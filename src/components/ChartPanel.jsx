import { Chart as ChartJS, ArcElement, Legend, Tooltip } from 'chart.js'
import { useMemo } from 'react'
import { Pie } from 'react-chartjs-2'
import { formatCurrency } from '../utils/format'

ChartJS.register(ArcElement, Legend, Tooltip)

const ChartPanel = ({ categoryTotals, totalSpent }) => {
  const hasData = totalSpent > 0

  const chartData = useMemo(() => {
    return {
      labels: categoryTotals.map((category) => category.label),
      datasets: [
        {
          data: categoryTotals.map((category) => category.total),
          backgroundColor: categoryTotals.map((category) => category.color),
          borderColor: 'rgba(255, 255, 255, 0.9)',
          borderWidth: 2,
          hoverOffset: 6,
        },
      ],
    }
  }, [categoryTotals])

  const chartOptions = useMemo(() => {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            boxWidth: 12,
            usePointStyle: true,
            color: '#2c2c38',
            padding: 14,
          },
        },
        tooltip: {
          callbacks: {
            label: (context) => {
              const label = context.label || ''
              const value = context.parsed || 0
              return `${label}: ${formatCurrency(value)}`
            },
          },
        },
      },
    }
  }, [])

  const breakdown = categoryTotals
    .filter((category) => category.total > 0)
    .sort((a, b) => b.total - a.total)

  return (
    <div className="panel__content">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Category mix</p>
          <h2 className="panel__title">Spending visual</h2>
        </div>
        <span className="panel__helper">Auto-refreshing insights.</span>
      </div>
      <div className="chart-area">
        {hasData ? (
          <Pie data={chartData} options={chartOptions} />
        ) : (
          <div className="chart-empty">
            <p className="chart-empty__title">No data yet</p>
            <p className="chart-empty__copy">
              Add a few expenses to unlock your pie chart.
            </p>
          </div>
        )}
      </div>
      <div className="breakdown">
        <div className="breakdown__header">
          <span className="breakdown__title">Breakdown</span>
          <span className="breakdown__value">{formatCurrency(totalSpent)}</span>
        </div>
        {breakdown.length ? (
          <ul className="breakdown__list">
            {breakdown.map((category) => {
              const share = totalSpent
                ? Math.round((category.total / totalSpent) * 100)
                : 0

              return (
                <li key={category.id} className="breakdown__item">
                  <span
                    className="color-dot"
                    style={{ backgroundColor: category.color }}
                  />
                  <div className="breakdown__details">
                    <span className="breakdown__label">{category.label}</span>
                    <span className="breakdown__amount">
                      {formatCurrency(category.total)}
                    </span>
                  </div>
                  <span className="breakdown__share">{share}%</span>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="breakdown__empty">
            Categories will appear once you add expenses.
          </p>
        )}
      </div>
    </div>
  )
}

export default ChartPanel
