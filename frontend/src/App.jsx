import { useState } from 'react'
import EmailForm from './components/EmailForm'
import EmailDisplay from './components/EmailDisplay'
import './App.css'

export default function App() {
  const [email, setEmail] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleGenerate({ language, name }) {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language, name }),
      })
      if (!res.ok) throw new Error(`Server error: ${res.status}`)
      setEmail(await res.json())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header>
        <h1>Humorous Email Generator</h1>
        <p className="tagline">Generate the most absurd recruitment email in the galaxy</p>
      </header>
      <main>
        <EmailForm onSubmit={handleGenerate} loading={loading} />
        {error && <p className="error">{error}</p>}
        {email && <EmailDisplay email={email} onReset={() => setEmail(null)} />}
      </main>
    </div>
  )
}
