from flask import Flask, request, jsonify
import joblib
import pandas as pd
from flask_cors import CORS

app = Flask(__name__)

# CORS أفضل إعداد
CORS(app, origins=["http://localhost:4200", "http://127.0.0.1:4200"], supports_credentials=True)

# تحميل الداتا مرة واحدة خارج الـ route (مهم جداً للأداء)
df_employees = None

def load_employees_data():
    global df_employees
    if df_employees is None:
        df = pd.read_csv("WA_Fn-UseC_-HR-Employee-Attrition.csv")
        df = df[['Age', 'Department', 'MonthlyIncome', 'OverTime', 'Attrition']]
        df['Status'] = df['Attrition'].apply(lambda x: "High Risk" if x == "Yes" else "Safe")
        df = df.drop(columns=['Attrition'])
        df_employees = df
    return df_employees

@app.route('/employees', methods=['GET'])
def employees():
    df = load_employees_data()
    return jsonify(df.to_dict(orient="records"))

@app.route('/')
def home():
    return "ML API is running!"

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        input_df = pd.DataFrame([data])
        
        input_encoded = pd.get_dummies(input_df)
        
        # مهم: لازم تستخدم نفس أسماء الأعمدة اللي الموديل متدرب عليها
        input_encoded = input_encoded.reindex(
            columns=joblib.load("columns.pkl") if 'columns.pkl' in globals() else scaler.feature_names_in_,
            fill_value=0
        )
        
        scaled = scaler.transform(input_encoded)
        prediction = model.predict(scaled)[0]
        probability = model.predict_proba(scaled)[0][1]

        return jsonify({
            "prediction": int(prediction),
            "label": "Leave" if prediction == 1 else "Stay",
            "probability": float(probability)
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 400


if __name__ == "__main__":
    model = joblib.load("best_model.pkl")
    scaler = joblib.load("scaler.pkl")
    load_employees_data()   # تحميل الداتا أول ما السيرفر يشتغل
    app.run(debug=True, port=5000)