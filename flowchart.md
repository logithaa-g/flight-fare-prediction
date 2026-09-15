# Flight Price Prediction – Simple Workflow

## 1. User Interaction
- User opens the web application
- Enters flight details (airline, source, destination, timings, class, date)
- Clicks the *Predict* button

## 2. Frontend (ReactJS)
- Validates input
- Prepares JSON request
- Sends POST request → `/predict` API (Flask)

## 3. Backend (Flask API)
- Receives JSON data
- Encodes categorical features
- Calculates date difference
- Loads trained model (`model.pkl`)
- Generates prediction using `model.predict()`
- Sends prediction back as JSON response

## 4. Output
- React displays the predicted flight price on screen
