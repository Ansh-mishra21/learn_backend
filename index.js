require('dotenv').config()

const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello Kirti Jii!')
})

app.get('/kirti',(req, res) =>{
    res.send("I am Ansh Mishra")
})

app.get('/ansh', (req, res) => {
    res.send('<h1>Ansh Ki kirti</h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})