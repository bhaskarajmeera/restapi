const express = require('express')
const app = express()
const port = 8000
let newDB=[
  {id:"1",fName:"bhaskar",lName:"ajmeera"},
  {id:"2",fName:"pavani",lName:"ajmeera"},
  {id:"3",fName:"dhiva",lName:"ajmeera"},
]
/* MAKE POST DATA AVAILABLE */
app.use(express.json())
/* router end point */
app.get('/', (req, res) => {
  
  res.json({message:"get method", users: newDB});
})
app.post('/', (req, res) => {
  
  console.log(req.body);
  newDB.push(req.body);
  res.json({message:"post method",
    
  });
})

app.put('/', (req, res) => {
  res.json({message:"put method"})
})

app.delete('/:id', (req, res) => {

  console.log(req.params)
  res.json({message:"delete method"})
})
/* port entr */
app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
