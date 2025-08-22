# Fire Crew URL Generator

A web application for fire management crews to generate and share standardized URLs containing crew information and fire assignments.

## 🚀 Features

- **Crew Configuration**: Easy interface for entering crew information
- **JSON Import**: Import crew data from JSON files
- **URL Generation**: Create shareable URLs with crew data
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Drag & Drop**: Reorder crew members easily

## 📁 Project Structure

```
my-html-project/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # Main stylesheet
├── js/
│   └── main.js             # JavaScript functionality
├── assets/                 # Images and icons
├── sample-crew-data.json   # Sample JSON template
└── README.md              # This file
```

## 🔥 JSON Import

The app supports importing crew data from JSON files. Expected format:

```json
{
  "crewNumber": "Crew Number",
  "fireName": "20XX Fire Name", 
  "fireNumber": "20XX Fire Number",
  "crewMembers": [
    {
      "name": "John Smith",
      "classification": "CRWB"
    }
  ]
}
```

**Supported Classifications**: FFT2, FFT1, CRWB, CRWBT, F1T, F1TD

## 🛠️ Setup

1. **Download** the project files
2. **Open** `index.html` in your web browser
3. **Optional**: Use a local server for development:
   ```bash
   python3 -m http.server 8000
   ```

## 🎨 Customization

Colors can be customized in `css/styles.css`:
- Primary: `#ff4500` (Orange Red)
- Secondary: `#8b4513` (Saddle Brown)
- Background: `#f5f1ed` (Light Beige)

## 🚀 Deployment

**GitHub Pages**: Push to GitHub and enable Pages in repository settings.

**Netlify**: Drag and drop the project folder to deploy instantly.

---
