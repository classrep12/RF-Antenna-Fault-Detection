import os
import pandas as pd

from predict import predict_fault


def predict_csv(file_path):

    # Read CSV file
    df = pd.read_csv(file_path)

    # Required feature columns
    required_columns = [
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

    # Check for missing columns
    missing_columns = []

    for column in required_columns:
        if column not in df.columns:
            missing_columns.append(column)

    if missing_columns:
        raise ValueError(
            f"Missing columns: {missing_columns}"
        )

    predicted_faults = []
    predicted_status = []
    confidence_scores = []

    # Predict every row
    for _, row in df.iterrows():

        result = predict_fault(row.to_dict())

        predicted_faults.append(
            result["prediction"]["fault"]
        )

        predicted_status.append(
            result["prediction"]["status"]
        )

        confidence_scores.append(
            result["prediction"]["confidence"]
        )

    # Add predictions to DataFrame
    df["Predicted Fault"] = predicted_faults
    df["Status"] = predicted_status
    df["Confidence (%)"] = confidence_scores

    return df