const express = require('express')
const app = express()
const port = 8000


/* router end point */
app.get('/', (req, res) => {
  res.send('Hello World!')
})
/* port entr */
app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
