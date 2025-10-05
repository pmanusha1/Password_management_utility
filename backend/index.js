import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import fetch from 'node-fetch'
import { checkPassword, checkBreach, generateStrongPassword } from './utils/password.js'

dotenv.config()

const app = express()
app.use(express.json())
app.use(cors({ origin: "http://localhost:5173" }))

const PORT = process.env.PORT || 3000
const SLACK_WEBHOOK = process.env.SLACK_WEBHOOK_URL

app.get('/', (req, res) => {
    res.send('Hello world')
})

app.post('/check-password', async (req, res) => {
    try {
      const { password } = req.body
  
      if (!password) {
        return res.status(400).json({ errors: ["Password required"], valid: false })
      }
  
      const errors = checkPassword(password)
      const breachMessage = await checkBreach(password)

      if (breachMessage) errors.push(breachMessage)
  
      const valid = errors.length === 0
  
      return res.json({
        errors,
        valid,
        message: valid ? ["Strong password"] : ""
      })
  
    } catch (err) {
      console.error(err)
      return res.status(500).json({ errors: ["Internal Server Error"], valid: false })
    }
}) 

app.post('/generate-password', async (req, res) => {
    try {
        let password
        let breachMessage

        do {
            password = generateStrongPassword(16)
            breachMessage = await checkBreach(password)
        } while(breachMessage)

        if (SLACK_WEBHOOK) {
            await fetch(SLACK_WEBHOOK, {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({text: `New generated password: ${password}`})
            })
        }
        res.json({
            valid: true,
            message: ["Strong password generated and sent to Slack securely."]
        })

    } catch (err) {
        console.error(err)
        res.status(500).json({ password: "", error: "Internal Server Error" })
    }
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})

export default app