from pydantic import BaseModel
from typing import List

class RFInput(BaseModel):
    Length: float
    Width: float
    Height: float
    Permittivity: float
    Conductivity: float
    Bend: float
    Feed: float
    S11: float
    VSWR: float
    Gain: float
    Efficiency: float
    Bandwidth: float
    epsilon_r: float



class TopPrediction(BaseModel):
    fault: str
    probability: float


class Prediction(BaseModel):
    fault: str
    status: str
    confidence: float
    top3_predictions: List[TopPrediction]


class PredictionResponse(BaseModel):
    success: bool
    prediction: Prediction