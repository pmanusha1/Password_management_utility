import request from "supertest";
import app from '../index.js'

describe("Password Management Utility", () => {
    test("Should return errors for weak password", async () => {
        const res = await request(app)
            .post('/check-password')
            .send({ password: "password1234" })
        
        expect(res.statusCode).toBe(200)
        expect(res.body.valid).toBe(false)
        expect(res.body.errors.length).toBeGreaterThan(0)
    })

    test("Should return success message for strong password", async () => {
        const res = await request(app)
            .post('/check-password')
            .send({ password: "Str0ng!Passw0rd2024" })
        
        expect(res.statusCode).toBe(200)
        expect(res.body.valid).toBe(true)
        expect(res.body.message).toContain("Strong password");
    })

    test("Should generate a strong password", async () => {
        const res = await request(app)
            .post('/generate-password')
        
        expect(res.statusCode).toBe(200)
        expect(res.body.valid).toBe(true)
        expect(res.body.message).toContain("Strong password generated and sent to Slack securely.");
    })
})