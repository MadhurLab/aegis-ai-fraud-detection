from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
import pickle

app = Flask(__name__)
CORS(app) # Enable CORS so our frontend can communicate with it

# 1. Mock Data Generation (Simulating a cybersecurity fraud dataset)
# In production, replace this by loading a real CSV: pd.read_csv('cyber_fraud.csv')
def train_mock_model():
    np.random.seed(42)
    n_samples = 1000
    
    data = {
        'amount': np.random.uniform(1, 1000, n_samples),
        'is_foreign_ip': np.random.randint(0, 2, n_samples),
        'failed_logins': np.random.randint(0, 5, n_samples),
        'time_of_day': np.random.uniform(0, 24, n_samples), # 0-24 hours
        'is_fraud': np.random.choice([0, 1], size=n_samples, p=[0.95, 0.05]) # 5% fraud
    }
    
    df = pd.DataFrame(data)
    X = df[['amount', 'is_foreign_ip', 'failed_logins', 'time_of_day']]
    y = df['is_fraud']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    # Save the model
    with open('fraud_model.pkl', 'wb') as f:
        pickle.dump(model, f)

# Train model on startup
train_mock_model()

@app.route('/api/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        
        # Extract features from request
        amount = float(data.get('amount', 0))
        is_foreign_ip = int(data.get('is_foreign_ip', 0))
        failed_logins = int(data.get('failed_logins', 0))
        time_of_day = float(data.get('time_of_day', 12))
        
        # Load model and predict
        with open('fraud_model.pkl', 'rb') as f:
            model = pickle.load(f)
            
        features = np.array([[amount, is_foreign_ip, failed_logins, time_of_day]])
        prediction = model.predict(features)[0]
        probability = model.predict_proba(features)[0][1] # Probability of being fraud
        
        return jsonify({
            'status': 'success',
            'is_fraud': int(prediction),
            'fraud_probability': round(float(probability) * 100, 2),
            'risk_level': 'High' if probability > 0.7 else 'Medium' if probability > 0.3 else 'Low'
        })
        
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 400

if __name__ == '__main__':
    app.run(port=5000, debug=True)