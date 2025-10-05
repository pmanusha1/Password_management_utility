import { useState } from 'react'
import './App.css'

function App() {
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const generatePassword = async () => {
    setLoading(true)
    try {
      const response = await fetch("http://localhost:3003/generate-password", { method: "POST" })
      const data = await response.json()
      setPassword("")
      setMessage(data.message)
    } catch(error) {
      console.log(error)
      setMessage(["Error connecting to server"])
    } finally {
      setLoading(false)
    }
  }

  const checkPassword = async () => {
    setLoading(true)
    try {
      const response = await fetch("http://localhost:3003/check-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      })
  
      const data = await response.json()
      setMessage(data.valid ? data.message : data.errors)
    } catch(error) {
      console.log(error)
      setMessage(["Error connecting to server"])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='App'>
      <h1>Password Management Utility</h1>
      <div className='Check'>
        <input
          type='password'
          placeholder='Enter password...'
          value={password}
          onChange={e => setPassword(e.target.value)}
          disabled={loading}
        />
      </div>

      <div className='Generate'>
        <button onClick={checkPassword}>Check</button>
        <button onClick={generatePassword}>Generate</button>
      </div>

      {loading ? (
        <div className='Message'>loading...</div> 
        ) : (
        message.length > 0 && (
          <div className='Message'>
            <ul>
              {message.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
        )
      )}
    </div>
  )
}

export default App
