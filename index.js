const express = require('express')
const app = express()
const PORT = 3000

// Final Commit for Activity 2

// Importante: Para mabasa ng server ang data na ipapadala natin sa POST
app.use(express.json())

// Listahan ng mga estudyante (Dito mase-save ang mga idadagdag mo)
let students = [
  { id: 1, name: 'Juan dela Cruz', course: 'BSIT' },
  { id: 2, name: 'Maria Santos', course: 'BSIT' }
]

// Route 1: GET / - Welcome message
app.get('/', (req, res) => {
  res.json({
    message: 'Hello from Express.js!',
    timestamp: new Date().toISOString()
  })
})

// Route 2: GET /api/students - Kunin ang listahan ng students
app.get('/api/students', (req, res) => {
  res.json({ 
    data: students, 
    count: students.length 
  })
})

// Extension Challenge: POST /api/students - Magdagdag ng bagong student
app.post('/api/students', (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    course: req.body.course || 'BSIT'
  }
  
  students.push(newStudent) // Idadagdag sa listahan
  res.status(201).json(newStudent)
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
