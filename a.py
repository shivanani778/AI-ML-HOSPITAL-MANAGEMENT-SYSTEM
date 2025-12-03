# CODE RUNS ON A SERVER (e.g., using Flask or Django)
# This is a conceptual representation of the Machine Learning logic.

# Import necessary libraries
import joblib
import numpy as np

# Load the pre-trained ML model (e.g., a Random Forest Classifier)
# In a real system, this model predicts the probability of an equipment failure.
try:
    model = joblib.load('equipment_failure_predictor.pkl')
except FileNotFoundError:
    print("Error: Model file not found.")

def calculate_failure_risk(usage_hours, power_usage_avg, temp_variance):
    """
    Takes equipment metrics and returns a risk probability (0 to 1).
    """
    # Prepare the input features for the model
    # Features must match the format the model was trained on
    features = np.array([[usage_hours, power_usage_avg, temp_variance]])

    # Get the prediction: probability of failure (Class 1)
    risk_probability = model.predict_proba(features)[:, 1][0]

    return risk_probability

# Example of what the server does when it receives data from the web page:
# input_data = {'hours': 2500, 'power': 15.5, 'temp_var': 1.2}
# risk = calculate_failure_risk(input_data['hours'], input_data['power'], input_data['temp_var'])
# print(f"Predicted Failure Risk: {risk:.2f}")