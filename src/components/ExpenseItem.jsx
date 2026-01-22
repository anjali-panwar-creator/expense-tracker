import { categoryLookup } from '../data/categories'
import { formatCurrency, formatDate } from '../utils/format'

const ExpenseItem = ({ expense, isEditing, onEdit, onDelete, index }) => {
  const category = categoryLookup[expense.category] || {
    label: 'Other',
    color: '#9AA3B2',
  }

  return (
    <li
      className={`expense-card${isEditing ? ' is-editing' : ''}`}
      style={{ '--index': index }}
    >
      <div className="expense-card__main">
        <div>
          <div className="expense-title">{expense.title}</div>
          <div className="expense-meta">
            <span
              className="category-tag"
              style={{ backgroundColor: category.color }}
            >
              {category.label}
            </span>
            <span className="expense-date">{formatDate(expense.date)}</span>
          </div>
          {expense.notes ? (
            <p className="expense-notes">{expense.notes}</p>
          ) : null}
        </div>
        <div className="expense-amount">{formatCurrency(expense.amount)}</div>
      </div>
      <div className="expense-actions">
        <button
          className="button button--ghost"
          type="button"
          onClick={() => onEdit(expense)}
        >
          Edit
        </button>
        <button
          className="button button--danger"
          type="button"
          onClick={() => onDelete(expense.id)}
        >
          Delete
        </button>
      </div>
    </li>
  )
}

export default ExpenseItem
