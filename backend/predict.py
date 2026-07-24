import pandas as pd
import numpy as np

from model_loader import model, label_encoder

# Feature order (must match training)
FEATURES = [
    "Length",
    "Width",
    "Height",
    "Permittivity",
    "Conductivity",
    "Bend",
    "Feed",
    "S11",
    "VSWR",
    "Gain",
    "Efficiency",
    "Bandwidth",
    "epsilon_r"
]


def predict_fault(data):
    """
    Predict antenna fault from RF measurements.
    """

    # Convert input into DataFrame
    df = pd.DataFrame([data])

    # Arrange columns in correct order
    df = df[FEATURES]

    # Predict class
    prediction = model.predict(df)

    # Convert numeric prediction to fault name
    predicted_fault = label_encoder.inverse_transform(prediction)[0]

    # Prediction probabilities
    probabilities = model.predict_proba(df)[0]

    # Highest confidence
    confidence = round(np.max(probabilities) * 100, 2)

    # Top 3 predictions
    top3_indices = np.argsort(probabilities)[::-1][:3]

    top3_predictions = []

    for idx in top3_indices:
        top3_predictions.append({
            "fault": label_encoder.inverse_transform([idx])[0],
            "probability": round(float(probabilities[idx]) * 100, 2)
        })

    # Determine system status
    NORMAL_CLASSES = {"No_Fault"}

    status = "Normal" if predicted_fault in NORMAL_CLASSES else "Fault"

    return {
        "success": True,
        "prediction": {
            "fault": predicted_fault,
            "status": status,
            "confidence": confidence,
            "top3_predictions": top3_predictions
        }
    }
    