# 📡 RF Antenna Fault Detection System

An AI-powered web application for detecting and classifying RF antenna faults using Machine Learning. The system predicts antenna faults from RF parameters through both manual input and CSV batch prediction, providing confidence scores, top predictions, and maintenance recommendations.
### [Demo Video Link](https://drive.google.com/file/d/1Y76hRqbcGaM2d2Tde0UruYJajUR8yoc3/view?usp=drive_link)
---

## 🚀 Project Overview

RF antennas are critical components in modern wireless communication systems. Manual fault diagnosis is often time-consuming and error-prone.

This project automates the fault detection process using a **Balanced Random Forest Classifier** trained on RF antenna parameters.

The application provides:

- Manual fault prediction
- Batch CSV prediction
- Confidence scores
- Top-3 predicted fault classes
- AI-generated maintenance recommendations
- Modern responsive web interface

---

## ✨ Features

### 🤖 AI-Based Fault Prediction

- Predicts antenna faults from 13 RF parameters
- Uses a trained Balanced Random Forest model
- Returns prediction confidence
- Displays Top-3 probable fault classes

---

### 📋 Manual Prediction

Users can manually enter antenna parameters including:

- Length
- Width
- Height
- Permittivity
- Conductivity
- Bend
- Feed
- S11
- VSWR
- Gain
- Efficiency
- Bandwidth
- epsilon_r

The model instantly predicts:

- Fault Type
- System Status
- Confidence Score
- Top 3 Predictions
- Recommendation

---

### 📁 CSV Batch Prediction

Upload an entire CSV dataset for batch inference.

The system:

- Validates CSV columns
- Predicts every row
- Generates confidence scores
- Returns a downloadable CSV with predictions

---

### 🎨 Modern Frontend

- Responsive UI
- Built with React + Tailwind CSS
- Animated cards
- Progress bars
- Status badges
- Interactive prediction reports

---

## 🧠 Machine Learning Model

| Property | Value |
|----------|-------|
| Algorithm | Balanced Random Forest |
| Classification | Multi-Class |
| Features | 13 |
| Fault Classes | 8 |
| Accuracy | **83.09%** |

The Balanced Random Forest algorithm was selected to improve prediction performance on imbalanced fault classes.

---

## 🏗 Tech Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router
- Lucide React

---

### Backend

- FastAPI
- Uvicorn
- Pandas
- NumPy
- Joblib
- Scikit-Learn

---

### Machine Learning

- Balanced Random Forest
- Decision Tree
- Label Encoder
- Model Serialization using Joblib

---

## 📂 Project Structure

```
RF-Antenna-Fault-Detection
│
├── backend/
│   ├── app.py
│   ├── predict.py
│   ├── csv_predict.py
│   ├── model_loader.py
│   ├── schemas.py
│   └── uploads/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── dataset/
│
├── models/
│   ├── balanced_random_forest.pkl
│   └── label_encoder.pkl
│
├── notebooks/
│
└── README.md
```

---

## ⚙ Installation

### Clone Repository

```bash
git clone https://github.com/classrep12/RF-Antenna-Fault-Detection.git

cd RF-Antenna-Fault-Detection
```

---

## Backend Setup

```bash
cd backend

pip install -r requirements.txt

uvicorn app:app --reload
```

Backend runs at

```
http://127.0.0.1:8000
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

## 📊 API Endpoints

### Manual Prediction

```
POST /predict
```

Returns

- Fault Type
- Status
- Confidence
- Top 3 Predictions

---

### CSV Prediction

```
POST /predict-csv
```

Returns a downloadable CSV containing predictions.

---

## 📈 Workflow

```
RF Parameters
      │
      ▼
 FastAPI Backend
      │
      ▼
Balanced Random Forest
      │
      ▼
Prediction
      │
      ▼
React Dashboard
```

---

## 🎯 Sample Prediction

Input

```
Length       : 46.72
Width        : 38.62
Height       : 1.46
S11          : -10.27
Gain         : 5.09
...
```

Output

```
Fault : Cracks

Status : Fault

Confidence : 92.4%

Top Predictions

1. Cracks
2. Surface Defect
3. Short Circuit
```

---

## 📚 Future Improvements

- Explainable AI (SHAP/LIME)
- Model Comparison Dashboard
- User Authentication
- Prediction History
- Cloud Database Integration
- Docker Deployment
- CI/CD Pipeline
- Real-Time Monitoring

---

## 👨‍💻 Author

**Harshita**

Machine Learning & Full Stack Developer

---

## 📄 License

This project is intended for educational and research purposes.

```

---

# ⭐ After Deployment

Once we deploy the project, we'll enhance this README further by adding:

- 🌐 **Live Demo** (Vercel link)
- 🚀 **Backend API** (Railway link)
- 📸 Screenshots/GIFs of the UI
- 🏅 GitHub badges (React, FastAPI, Python, Tailwind, License)
- 📈 Architecture diagram
- 🔗 Portfolio link (if you have one)

That final version will make your repository look production-ready and stand out to recruiters.
