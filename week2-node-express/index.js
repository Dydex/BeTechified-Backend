const express = require('express')
require('dotenv').config();

const app = express()


const port = process.env.PORT

app.use(express.json())

app.get('/', (req, res) => {
    res.send('My Week 2 API!')
})

app.post('/user', (req, res) => {
    const { name, email } = req.body
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' })
    }
    res.status(201).json({ message: `Hello, ${name}` })
})

app.get('/user/:id', (req, res) => {
    const userId = req.params.id
    res.json({ id: userId, name: `User ${userId} profile` })
})

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
})