import pandas as pd
import numpy as np
import pickle
import time
import os
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import r2_score, mean_absolute_error

def train_model(csv_path="flight.csv", output_model_path="model.pkl"):
    print("🚀 Training Flight Fare Prediction Model...", flush=True)
    start_time = time.time()
    
    if not os.path.exists(csv_path):
        raise FileNotFoundError(f"Dataset '{csv_path}' not found!")

    df = pd.read_csv(csv_path)

    # Clean unnamed column if present
    if "Unnamed: 0" in df.columns:
        df.drop(columns=["Unnamed: 0"], inplace=True)
    if "" in df.columns:
        df.drop(columns=[""], inplace=True)

    # Encodings
    stops_map = {'zero': 0, 'one': 1, 'two_or_more': 2}
    class_map = {'Economy': 0, 'Business': 1}

    df['stops'] = df['stops'].map(stops_map).fillna(0).astype(int)
    df['class'] = df['class'].map(class_map).fillna(0).astype(int)

    categorical_cols = ['airline', 'source_city', 'departure_time', 'arrival_time', 'destination_city']
    df_encoded = pd.get_dummies(df, columns=categorical_cols, drop_first=True)

    if 'flight' in df_encoded.columns:
        df_encoded.drop(columns=['flight'], inplace=True)

    X = df_encoded.drop(columns=['price'])
    y = df_encoded['price']

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    rf = RandomForestRegressor(n_estimators=100, max_depth=20, n_jobs=-1, random_state=42)
    rf.fit(X_train, y_train)

    y_pred = rf.predict(X_test)
    r2 = r2_score(y_test, y_pred)
    mae = mean_absolute_error(y_test, y_pred)

    print(f"✅ Training completed in {time.time() - start_time:.2f}s | R² Accuracy: {r2:.4f} | MAE: ₹{mae:.2f}", flush=True)

    model_data = {
        'model': rf,
        'features': X.columns.tolist(),
        'stops_map': stops_map,
        'class_map': class_map
    }

    with open(output_model_path, "wb") as f:
        pickle.dump(model_data, f)

    print(f"💾 Model saved successfully to '{output_model_path}'!", flush=True)
    return model_data

if __name__ == "__main__":
    train_model()
