# Property Analytics Dashboard

A beautiful, interactive dashboard for visualizing property data from the Microburbs API.

## 🚀 Quick Start

### Option 1: Run with Proxy Server (Recommended - Fixes CORS)

This option uses a Node.js proxy server to bypass CORS restrictions.

**Steps:**

1. **Install Node.js** (if not already installed)
   - Download from: https://nodejs.org/
   - Choose the LTS version

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   ```
   http://localhost:3000/property-dashboard.html
   ```

The server will proxy API requests to avoid CORS issues!

### Option 2: Open HTML Directly (Uses Mock Data)

Simply open `property-dashboard.html` in your browser. It will use mock data for demonstration since the API has CORS restrictions.

---

## 🛠️ How It Works

### The CORS Problem
When you try to call an API directly from browser JavaScript, the API server needs to allow your domain (CORS headers). The Microburbs API doesn't allow direct browser calls, resulting in CORS errors.

### The Solution: Proxy Server
The Node.js server acts as a middleman:
- Your browser → calls → Local server (no CORS issue)
- Local server → calls → Microburbs API (server-to-server, no CORS)
- Local server → returns data → Your browser

### Project Structure
```
├── property-dashboard.html  # Frontend dashboard
├── server.js                # Proxy server
├── package.json             # Node.js dependencies
└── README.md               # This file
```

---

## 📊 Features

- **Interactive Charts**: Property types, bedrooms, prices, and trends
- **Statistics Dashboard**: Key metrics at a glance
- **Property Listings**: Detailed table with filtering
- **Responsive Design**: Works on all devices
- **Real-time Search**: Look up any suburb

---

## 🔧 Alternative CORS Solutions

### 1. Browser Extension (Quick Test)
Install a CORS unblcker extension:
- Chrome: "Allow CORS: Access-Control-Allow-Origin"
- Firefox: "CORS Everywhere"

⚠️ Only use for testing, not production!

### 2. Python Proxy Server
If you prefer Python:

```python
from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

@app.route('/api/properties')
def get_properties():
    suburb = request.args.get('suburb', 'Belmont North')
    response = requests.get(
        f'https://www.microburbs.com.au/report_generator/api/suburb/properties?suburb={suburb}',
        headers={
            'Authorization': 'Bearer test',
            'Content-Type': 'application/json'
        }
    )
    return jsonify(response.json())

if __name__ == '__main__':
    app.run(port=3000)
```

Install dependencies: `pip install flask flask-cors requests`

### 3. Deploy to Production
Host on platforms that support backend:
- **Vercel**: Supports Node.js serverless functions
- **Netlify**: Supports serverless functions
- **Heroku**: Full backend support
- **AWS/Google Cloud**: Complete control

---

## 🎨 Customization

Edit `property-dashboard.html` to customize:
- Colors in the `<style>` section
- Chart types (bar, line, pie, etc.)
- Add more statistics
- Modify the table columns

---

## 📝 API Details

**Endpoint:**
```
GET https://www.microburbs.com.au/report_generator/api/suburb/properties
```

**Parameters:**
- `suburb`: The suburb name (e.g., "Belmont North")

**Headers:**
- `Authorization: Bearer test`
- `Content-Type: application/json`

---

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Change PORT in server.js to a different number
const PORT = 3001; // or any available port
```

**Dependencies not installing?**
```bash
# Try clearing npm cache
npm cache clean --force
npm install
```

**API not returning data?**
- Check if the API is accessible
- Verify the suburb name spelling
- Check browser console for errors

---

## 📚 Technologies Used

- **Frontend**: HTML, CSS, JavaScript
- **Charts**: Chart.js
- **Backend**: Node.js, Express
- **CORS Handling**: cors middleware

---

## 🎯 Next Steps

1. Add more suburbs for comparison
2. Implement data caching
3. Add export to PDF/Excel
4. Create user authentication
5. Add map visualization
6. Historical data trends

---

## 📄 License

Free to use for your project!

---

**Need Help?** Check the browser console for detailed error messages.
