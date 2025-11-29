import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
import joblib

# 1. Create a dummy dataset
data = {
    'nitrogen': np.random.rand(100) * 100,
    'phosphorus': np.random.rand(100) * 50,
    'potassium': np.random.rand(100) * 50,
    'yield': np.random.rand(100) * 1000
}
df = pd.DataFrame(data)

# Assume yield is a function of the nutrients
df['yield'] = 2 * df['nitrogen'] + 3 * df['phosphorus'] + 1.5 * df['potassium'] + np.random.normal(0, 10, 100)

# 2. Train a model
X = df[['nitrogen', 'phosphorus', 'potassium']]
y = df['yield']

model = LinearRegression()
model.fit(X, y)

# 3. Save the model
joblib.dump(model, 'model.pkl')

print("Model created and saved as model.pkl")
