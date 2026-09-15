<div align="center">

# ✈️ Flight Fare Prediction

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://flight-fare-prediction-indol.vercel.app)
[![Python](https://img.shields.io/badge/Python-3.11-blue?style=for-the-badge&logo=python)](https://python.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org)
[![Flask](https://img.shields.io/badge/Flask-3.0-000000?style=for-the-badge&logo=flask)](https://flask.palletsprojects.com)
[![scikit-learn](https://img.shields.io/badge/scikit--learn-1.4-F7931E?style=for-the-badge&logo=scikit-learn)](https://scikit-learn.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com)

> **An AI-powered flight fare prediction system** — enter your flight details and get an instant price estimate powered by a Random Forest ML model trained on 300K+ Indian domestic flight records.

</div>

---

## 🖥️ Live Demo

🌐 **Frontend (Vercel):** [https://flight-fare-prediction-indol.vercel.app](https://flight-fare-prediction-indol.vercel.app)

> **Note:** The live demo UI is fully functional. To enable real ML predictions, the Python backend must be running (locally or via the Render deployment below).

---

## 🚀 Features

| Feature | Description |
|---|---|
| 🤖 **ML Prediction** | Random Forest model trained on 300K+ flight records with R² > 0.98 |
| 🌐 **Multi-language** | Supports English, Hindi, Tamil, and Telugu UI |
| 🌙 **Dark / Light Mode** | Persistent theme toggle |
| 🔐 **Auth Flow** | Sign In / Sign Up page with mock authentication (Firebase-ready) |
| 📅 **Date-aware Pricing** | Factors in how far in advance you're booking |
| ⚡ **Real-time API** | Sub-second predictions via REST API |
| 📱 **Responsive Design** | Works on desktop, tablet, and mobile |

---

## 🧱 Architecture

```
┌─────────────────────────────────────────┐
│           React Frontend (Vite)         │
│        flight-prediction/src/           │
│  - App.jsx (main UI + form logic)       │
│  - AuthPage.jsx (login/signup)          │
│  Deployed on: Vercel                    │
└───────────────┬─────────────────────────┘
                │ HTTP POST /predict
                ▼
┌─────────────────────────────────────────┐
│         Flask REST API (Python)         │
│              app.py                     │
│  - Loads model.pkl (Random Forest)      │
│  - Encodes categorical inputs           │
│  - Returns price prediction             │
│  Deployed on: Render.com                │
└───────────────┬─────────────────────────┘
                │
                ▼
┌─────────────────────────────────────────┐
│       Random Forest Regressor           │
│         (scikit-learn)                  │
│  - Trained on flight.csv                │
│  - 100 estimators, max_depth=20         │
│  - Saved as model.pkl via pickle        │
└─────────────────────────────────────────┘
```

---

## 🗂️ Project Structure

```
flight-fare-prediction/
├── flight-prediction/          # React + Vite frontend
│   ├── src/
│   │   ├── App.jsx             # Main application component
│   │   ├── components/
│   │   │   └── AuthPage.jsx    # Authentication UI
│   │   └── main.jsx
│   ├── .env.example            # Environment variable template
│   ├── vite.config.js
│   └── package.json
├── app.py                      # Flask backend API
├── train.py                    # ML model training script
├── requirements.txt            # Python dependencies
├── render.yaml                 # Render.com deployment config
├── vercel.json                 # Vercel deployment config
├── flight.csv                  # Training dataset (300K+ records)
└── Flight Price Prediction Using Python.ipynb  # EDA notebook
```

---

## ⚙️ Local Setup

### Prerequisites
- Python 3.9+
- Node.js 18+
- npm

---

### 1. Clone the Repository

```bash
git clone https://github.com/logithaa-g/flight-fare-prediction.git
cd flight-fare-prediction
```

---

### 2. Backend Setup (Flask + ML)

```bash
# Create and activate a virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Train the model (generates model.pkl — takes ~2-5 mins)
python train.py

# Start the Flask server
python app.py
```

The backend will be running at: `http://127.0.0.1:5000`

---

### 3. Frontend Setup (React)

```bash
cd flight-prediction

# Copy and configure environment variables
cp .env.example .env

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The frontend will be running at: `http://localhost:5173`

---

## 🌐 Deployment

### Frontend → Vercel

The frontend is configured for one-click Vercel deployment via `vercel.json`.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/logithaa-g/flight-fare-prediction)

**Environment Variables to set in Vercel:**

| Variable | Value |
|---|---|
| `VITE_API_URL` | Your Render.com backend URL (e.g., `https://flight-fare-api.onrender.com`) |

---

### Backend → Render.com

1. Go to [Render.com](https://render.com) → **New Web Service**
2. Connect your GitHub repo: `logithaa-g/flight-fare-prediction`
3. Render auto-detects `render.yaml` and configures:
   - Build: `pip install -r requirements.txt && python train.py`
   - Start: `gunicorn app:app`
4. After deploy, copy the URL → add it to Vercel's `VITE_API_URL` env variable

> ⚠️ **Note:** Training takes ~5-10 minutes on Render's free tier. The `flight.csv` dataset must be present in the repo.

---

## 🤖 ML Model Details

| Parameter | Value |
|---|---|
| **Algorithm** | Random Forest Regressor |
| **Dataset** | Indian domestic flights (EaseMyTrip) |
| **Records** | ~300,000+ flight entries |
| **Features** | Airline, Source, Destination, Class, Stops, Departure Time, Arrival Time, Days to Departure |
| **Estimators** | 100 trees |
| **Max Depth** | 20 |
| **R² Score** | > 0.98 |

### Supported Airlines
`AirAsia` · `Indigo` · `Go First` · `SpiceJet` · `Air India` · `Vistara`

### Supported Routes
Delhi · Mumbai · Bangalore · Kolkata · Hyderabad · Chennai

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **ML Model** | scikit-learn (Random Forest) |
| **Backend** | Python, Flask, Gunicorn |
| **Frontend** | React 18, Vite, Tailwind CSS |
| **Icons** | Lucide React |
| **HTTP Client** | Axios |
| **Deployment (FE)** | Vercel |
| **Deployment (BE)** | Render.com |

---

## 🧪 API Reference

### `POST /predict`

**Request Body:**
```json
{
  "airline": "Indigo",
  "source_city": "Delhi",
  "destination_city": "Mumbai",
  "departure_time": "Morning",
  "arrival_time": "Afternoon",
  "stops": "zero",
  "class": "Economy",
  "departure_date": "2025-12-25"
}
```

**Response:**
```json
{
  "prediction": 5432.50
}
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">
Made with ❤️ | Flight Fare Prediction using Machine Learning
</div>

