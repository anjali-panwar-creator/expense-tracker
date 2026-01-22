import ExpenseItem from './ExpenseItem'

const ExpenseList = ({ expenses, onEdit, onDelete, editingId }) => {
  if (!expenses.length) {
    return (
      <div className="panel__content">
        <div className="panel__header">
          <div>
            <p className="panel__eyebrow">Timeline</p>
            <h2 className="panel__title">Recent activity</h2>
          </div>
          <span className="panel__helper">Nothing here yet.</span>
        </div>
        <div className="empty-state">
          <p className="empty-state__title">No expenses logged</p>
          <p className="empty-state__copy">
            Add your first expense to see a running list of activity.
          </p>
        </div>
      </div>
    )
  }

  const orderedExpenses = [...expenses].sort((first, second) => {
    const firstDate = new Date(first.date).getTime()
    const secondDate = new Date(second.date).getTime()

    if (Number.isNaN(firstDate) || Number.isNaN(secondDate)) {
      return 0
    }

    return secondDate - firstDate
  })

  return (
    <div className="panel__content">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Timeline</p>
          <h2 className="panel__title">Recent activity</h2>
        </div>
        <span className="panel__helper">{expenses.length} entries</span>
      </div>
      <ul className="expense-list">
        {orderedExpenses.map((expense, index) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            isEditing={editingId === expense.id}
            onEdit={onEdit}
            onDelete={onDelete}
            index={index}
          />
        ))}
      </ul>
    </div>
  )
}

export default ExpenseList
