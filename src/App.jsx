import { useMemo, useState } from 'react'
import ChartPanel from './components/ChartPanel'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import Header from './components/Header'
import SummaryCard from './components/SummaryCard'
import { categories, defaultCategoryId } from './data/categories'
import { seedExpenses } from './data/seedExpenses'
import './styles/app.css'

const createId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }

  return `exp-${Date.now()}`
}

function App() {
  const [expenses, setExpenses] = useState(seedExpenses)
  const [editingExpense, setEditingExpense] = useState(null)

  const totalSpent = useMemo(() => {
    return expenses.reduce((sum, expense) => sum + expense.amount, 0)
  }, [expenses])

  const categoryTotals = useMemo(() => {
    return categories.map((category) => {
      const total = expenses.reduce((sum, expense) => {
        if (expense.category !== category.id) {
          return sum
        }

        return sum + expense.amount
      }, 0)

      return {
        ...category,
        total,
      }
    })
  }, [expenses])

  const averageSpend = expenses.length ? totalSpent / expenses.length : 0

  const topCategory = useMemo(() => {
    if (!categoryTotals.length) {
      return null
    }

    const [highest] = [...categoryTotals].sort((a, b) => b.total - a.total)
    if (!highest || highest.total <= 0) {
      return null
    }

    return highest
  }, [categoryTotals])

  const handleSubmit = (formValues) => {
    if (editingExpense) {
      setExpenses((prevState) =>
        prevState.map((expense) =>
          expense.id === editingExpense.id
            ? {
                ...expense,
                ...formValues,
              }
            : expense
        )
      )
      setEditingExpense(null)
      return
    }

    const newExpense = {
      id: createId(),
      ...formValues,
    }

    setExpenses((prevState) => [newExpense, ...prevState])
  }

  const handleEdit = (expense) => {
    setEditingExpense(expense)
  }

  const handleCancelEdit = () => {
    setEditingExpense(null)
  }

  const handleDelete = (expenseId) => {
    setExpenses((prevState) =>
      prevState.filter((expense) => expense.id !== expenseId)
    )

    if (editingExpense?.id === expenseId) {
      setEditingExpense(null)
    }
  }

  return (
    <div className="app">
      <Header />
      <main className="dashboard">
        <section className="panel panel--form">
          <ExpenseForm
            categories={categories}
            defaultCategoryId={defaultCategoryId}
            editingExpense={editingExpense}
            onSubmit={handleSubmit}
            onCancelEdit={handleCancelEdit}
          />
        </section>
        <section className="panel panel--summary">
          <SummaryCard
            totalSpent={totalSpent}
            transactionCount={expenses.length}
            averageSpend={averageSpend}
            topCategory={topCategory}
          />
        </section>
        <section className="panel panel--chart">
          <ChartPanel categoryTotals={categoryTotals} totalSpent={totalSpent} />
        </section>
        <section className="panel panel--list">
          <ExpenseList
            expenses={expenses}
            editingId={editingExpense?.id}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </section>
      </main>
    </div>
  )
}

export default App
