const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('.'));
app.get('/api/properties', async (req, res) => {
    const suburb = req.query.suburb || 'Belmont North';
    
    try {
        const response = await fetch(
            `https://www.microburbs.com.au/report_generator/api/suburb/properties?suburb=${encodeURIComponent(suburb)}`,
            {
                method: 'GET',
                headers: {
                    'Authorization': 'Bearer test',
                    'Content-Type': 'application/json'
                }
            }
        );

        const textData = await response.text();
        
        const cleanedData = textData
            .replace(/:\s*NaN/g, ': null')
            .replace(/:\s*Infinity/g, ': null')
            .replace(/:\s*-Infinity/g, ': null');
        
        const data = JSON.parse(cleanedData);
        
        console.log('✅ Successfully fetched data for:', suburb);
        res.json(data);
    } catch (error) {
        console.error('❌ Error fetching data:', error.message);
        res.status(500).json({ error: 'Failed to fetch data from API', details: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    console.log(`📊 Dashboard: http://localhost:${PORT}/property-dashboard.html`);
});