const express= require('express')
const app= express()
const port= 3000

app.use(express.json())

app.use(express.static('public'))

const urlroutes= require('./routes/urlroutes')

app.use ('/',urlroutes)

const {redirectUrl}= require('./controlers/urlcontrolers')  

app.get('/:code',redirectUrl) 


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

