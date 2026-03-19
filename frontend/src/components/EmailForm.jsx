import { useState } from 'react'

export default function EmailForm({ onSubmit, loading }) {
  const [language, setLanguage] = useState('en')
  const [name, setName] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit({ language, name: name.trim() })
  }

  return (
    <form className="email-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="language">Language</label>
        <select
          id="language"
          value={language}
          onChange={e => setLanguage(e.target.value)}
        >
          <option value="en">English</option>
          <option value="he">עברית</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input
          id="name"
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </div>
      <button type="submit" disabled={loading}>
        {loading ? 'Generating…' : 'Generate Email'}
      </button>
    </form>
  )
}
