const express = require('express')
const app = express()
const PORT = 3000

// Route para sa home page
app.get('/', (req, res) => {
  res.json({
    message: 'Hello from Express.js!',
    timestamp: new Date().toISOString()
  })
})

// Route para sa "About"
app.get('/about', (req, res) => {
  res.send('Tungkol ito sa aking Activity 2 API!')
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
