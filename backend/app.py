from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, UploadFile, File
from fastapi.responses import FileResponse

import os
import uuid

from model_loader import model
from predict import predict_fault
from csv_predict import predict_csv
from schemas import RFInput, PredictionResponse

app = FastAPI(
    title="RF Antenna Fault Detection API",
    version="1.0.0",
    description="AI Powered RF Antenna Fault Detection System"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "RF Antenna Fault Detection API is Running"
    }


@app.get("/health")
def health():
    return {
        "status": "Healthy",
        "model_loaded": model is not None
    }


@app.post(
    "/predict",
    response_model=PredictionResponse,
    summary="Predict Antenna Fault",
    description="Predict the fault type from manual RF antenna measurements."
)
def predict(data: RFInput):

    result = predict_fault(data.model_dump())

    return result

@app.post(
    "/predict-csv",
    summary="Predict Faults from CSV"
)
async def predict_csv_file(file: UploadFile = File(...)):
    # Create uploads folder if it doesn't exist
    os.makedirs("uploads", exist_ok=True)

    # Generate a unique filename
    input_path = os.path.join(
        "uploads",
        f"{uuid.uuid4()}_{file.filename}"
    )

    # Save uploaded CSV
    with open(input_path, "wb") as buffer:
        buffer.write(await file.read())

    # Predict all rows
    predicted_df = predict_csv(input_path)

    # Output file path
    output_path = os.path.join(
        "uploads",
        f"predicted_{file.filename}"
    )

    # Save predicted CSV
    predicted_df.to_csv(output_path, index=False)

    # Return the predicted CSV
    return FileResponse(
        path=output_path,
        filename=f"predicted_{file.filename}",
        media_type="text/csv"
    )