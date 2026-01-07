import { useState, useEffect } from 'react'
import './App.css'

interface Expense {
  id: number
  description: string
  amount: number
  date: string
  category: string
}

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [editing, setEditing] = useState<number | null>(null)
  const [form, setForm] = useState({ description: '', amount: '', date: '', category: '' })

  useEffect(() => {
    const saved = localStorage.getItem('expenses')
    if (saved) setExpenses(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
  }, [expenses])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editing !== null) {
      setExpenses(expenses.map(exp => exp.id === editing ? { ...exp, ...form, amount: parseFloat(form.amount) } : exp))
      setEditing(null)
    } else {
      const newExpense: Expense = {
        id: Date.now(),
        ...form,
        amount: parseFloat(form.amount)
      }
      setExpenses([...expenses, newExpense])
    }
    setForm({ description: '', amount: '', date: '', category: '' })
  }

  const editExpense = (expense: Expense) => {
    setEditing(expense.id)
    setForm({ description: expense.description, amount: expense.amount.toString(), date: expense.date, category: expense.category })
  }

  const deleteExpense = (id: number) => {
    setExpenses(expenses.filter(exp => exp.id !== id))
  }

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0)

  return (
    <div className="app">
      <h1>Track My Expense</h1>
      <form onSubmit={handleSubmit} className="expense-form">
        <input
          type="text"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          required
        />
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          required
        />
        <button type="submit">{editing ? 'Update' : 'Add'} Expense</button>
        {editing && <button type="button" onClick={() => { setEditing(null); setForm({ description: '', amount: '', date: '', category: '' }) }}>Cancel</button>}
      </form>
      <div className="expense-list">
        <h2>Expenses</h2>
        <p>Total: ${total.toFixed(2)}</p>
        {expenses.map(expense => (
          <div key={expense.id} className="expense-item">
            <span>{expense.description} - ${expense.amount} - {expense.date} - {expense.category}</span>
            <button onClick={() => editExpense(expense)}>Edit</button>
            <button onClick={() => deleteExpense(expense.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
