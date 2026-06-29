const express = require('express')
const cors = require('cors')

const app=express()
const PORT = 5000

app.use(cors())
app.use(express.json())

// Function to convert postcode to coordinates using nomatim api
const geocodePostcode = async (postcode) => {
    const response = await fetch(`https://nominatim.openstreetmap.org/search?postalcode=${postcode}&country=australia&format=json`, {
        headers: {
            'User-Agent': 'solar-3d-app/1.0'
        }
    })
    const data = await response.json()
    // Invalid Postcode Handling
    if (!data || data.length === 0) {
        return null
    }
    return {lat: data[0].lat, lon: data[0].lon}
}

// Get Postcode from user
app.post('/api/postcode', async (req, res) => {
    const { postcode } = req.body
    const coords = await geocodePostcode(postcode)
    if(!coords){
        return res.status(404).json({ error: 'Postcode not found'})
    }
    res.json(coords)
})

app.get('/health', (req, res) =>{
    res.json({ status: 'ok' })
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})