import crypto from 'crypto'

export const rules = [
    { test: (p) => p.length >= 12, message: "Must be at least 12 characters" },
    { test: (p) => /[A-Z]/.test(p), message: "Must contain uppercase letter" },
    { test: (p) => /[a-z]/.test(p), message: "Must contain lowercase letter" },
    { test: (p) => /[0-9]/.test(p), message: "Must contain a number" },
    { test: (p) => /[!@#$%^&*(),.?":{}|<>]/.test(p), message: "Must contain special character" }
]

export const checkPassword = (password) => {
    return rules.filter(rule => !rule.test(password)).map(rule => rule.message)
}

export const checkBreach = async (password) => {

    const hashPassword = crypto.createHash('sha1').update(password).digest('hex').toUpperCase()
    const prefix = hashPassword.substring(0, 5)
    const suffix = hashPassword.substring(5)

    const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`)
    const data = await response.text()

    const lines = data.split('\n')
    const breachedLine = lines.find(line => line.split(':')[0] === suffix)

    if (breachedLine) {
        return 'Password found in breach database'
    }

    return null
}

export const generateStrongPassword = (len) => {
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()'
    let password = ''

    for ( let i = 0; i < len; i++) {
        password += charset.charAt(Math.floor(Math.random() * charset.length))
    }

    return password
}