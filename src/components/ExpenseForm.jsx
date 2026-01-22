import { useEffect, useMemo, useState } from 'react'

const buildInitialForm = (defaultCategoryId) => ({
  title: '',
  amount: '',
  category: defaultCategoryId,
  date: new Date().toISOString().slice(0, 10),
  notes: '',
})

const ExpenseForm = ({
  categories,
  defaultCategoryId,
  editingExpense,
  onSubmit,
  onCancelEdit,
}) => {
  const [formData, setFormData] = useState(() => buildInitialForm(defaultCategoryId))
  const [error, setError] = useState('')

  useEffect(() => {
    if (editingExpense) {
      setFormData({
        title: editingExpense.title,
        amount: editingExpense.amount.toString(),
        category: editingExpense.category,
        date: editingExpense.date,
        notes: editingExpense.notes || '',
      })
      setError('')
      return
    }

    setFormData(buildInitialForm(defaultCategoryId))
    setError('')
  }, [defaultCategoryId, editingExpense])

  const submitLabel = editingExpense ? 'Update expense' : 'Add expense'

  const helperCopy = useMemo(() => {
    return editingExpense
      ? `Editing: ${editingExpense.title}`
      : 'Log a new expense in seconds.'
  }, [editingExpense])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const trimmedTitle = formData.title.trim()
    const parsedAmount = Number(formData.amount)

    if (!trimmedTitle) {
      setError('Add a short title to keep it searchable.')
      return
    }

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError('Enter a valid amount greater than zero.')
      return
    }

    setError('')

    onSubmit({
      title: trimmedTitle,
      amount: parsedAmount,
      category: formData.category || defaultCategoryId,
      date: formData.date || new Date().toISOString().slice(0, 10),
      notes: formData.notes.trim(),
    })

    if (!editingExpense) {
      setFormData(buildInitialForm(defaultCategoryId))
    }
  }

  return (
    <div className="panel__content">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Add + Edit</p>
          <h2 className="panel__title">Track an expense</h2>
        </div>
        <span className="panel__helper">{helperCopy}</span>
      </div>
      <form className="expense-form" onSubmit={handleSubmit}>
        <div className="field-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Eg. Grocery run"
            value={formData.title}
            onChange={handleChange}
            autoComplete="off"
          />
        </div>
        <div className="field-row">
          <div className="field-group">
            <label htmlFor="amount">Amount</label>
            <input
              id="amount"
              name="amount"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={formData.amount}
              onChange={handleChange}
            />
          </div>
          <div className="field-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="field-row">
          <div className="field-group">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
            />
          </div>
          <div className="field-group">
            <label htmlFor="notes">Notes</label>
            <input
              id="notes"
              name="notes"
              type="text"
              placeholder="Optional details"
              value={formData.notes}
              onChange={handleChange}
            />
          </div>
        </div>
        {error ? <p className="form-error">{error}</p> : null}
        <div className="form-actions">
          {editingExpense ? (
            <button
              className="button button--ghost"
              type="button"
              onClick={onCancelEdit}
            >
              Cancel
            </button>
          ) : null}
          <button className="button button--primary" type="submit">
            {submitLabel}
          </button>
        </div>
      </form>
    </div>
  )
}

export default ExpenseForm
