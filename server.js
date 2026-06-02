const express = require('express')
const app = express()
const port = 8000


/* router end point */
app.get('/', (req, res) => {
  res.send('get method')
})
app.post('/', (req, res) => {
  res.send('post method')
})

app.put('/', (req, res) => {
  res.send('post method')
})

app.delete('/', (req, res) => {
  res.send('post method')
})
/* port entr */
app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
