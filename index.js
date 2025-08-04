require('dotenv').config()
const express = require('express')
const app = express()

const port = 3000

app.get('/', (req, res) => {
  res.send('Hello world!')
})

app.get('/twitter', (req,res)=>{
  res.send('shorya')
})
app.get('/login', (req,res)=>{
  res.send('<h1>please login on shorya ka application</h1>')
})
app.get('/youtube', (req,res)=>{
  res.send('<h2>Chai or code</h2>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
