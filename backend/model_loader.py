import joblib
from pathlib import Path

# Project Root
BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_PATH = BASE_DIR / "models" / "balanced_random_forest.pkl"
ENCODER_PATH = BASE_DIR / "models" / "label_encoder.pkl"

print("Loading AI Model...")

model = joblib.load(MODEL_PATH)
label_encoder = joblib.load(ENCODER_PATH)

print("Model Loaded Successfully!")