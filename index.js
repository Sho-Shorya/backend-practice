require('dotenv').config()
const express = require('express')

const app = express();
const port = 3000

app.get('/', (req, res) => {
  res.send("server is running perfectly")
})

app.get('/jokes', (req,res) => {
  const jokes = [
    {
      id: 1,
      level: "High",
      content: "this is a high level joke"
    },
    {
      id: 2,
      level: "low",
      content: "A low level joke"
    },
    {
      id: 3,
      level: "mid",
      content: "this is a mid level joke"
    },
  ]
  JSON.stringify(jokes)
  res.send(jokes)
})
app.get('/about',(req,res)=>{
  res.send("this is an about section")
})

app.listen(port, () => {
  console.log(`server is running on localhost:${port}`);
})