const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.send('Hello Sir, experiment is working!')
})

app.get('/health', (req, res) => {
  res.status(200).send('OK')
})

app.listen(8080, () => {
  console.log('App running on port 8080')
})
