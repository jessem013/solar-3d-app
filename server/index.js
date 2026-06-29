const express = require('express')
const cors = require('cors')

const app=express()
const PORT = 5000

app.use(cors())
app.use(express.json())

app.post('/api/postcode', (req, res) => {
    const { postcode } = req.body
    console.log('Received postcode:', postcode)
    res.json({ received: postcode })
})

app.get('/health', (req, res) =>{
    res.json({ status: 'ok' })
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})