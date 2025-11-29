import sys
import os
import joblib
from fastapi import FastAPI, Request, Depends, HTTPException, status
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi.security import OAuth2PasswordRequestForm
from pydantic import BaseModel
import pandas as pd
from sqlalchemy.orm import Session
from datetime import timedelta



from . import auth, i18n
from .database import get_db, User, create_tables

# Create tables on startup
create_tables()

# Pydantic model for input data
class Nutrients(BaseModel):
    nitrogen: float
    phosphorus: float
    potassium: float

# Load the trained model
model = joblib.load('model.pkl')

app = FastAPI()

# Mount a static directory for CSS, JS, etc. (optional)
app.mount("/static", StaticFiles(directory="static"), name="static")

# Setup Jinja2 templates
templates = Jinja2Templates(directory="templates")


# --- Internationalization ---
@app.on_event("startup")
def startup_event():
    i18n.load_translations()


# --- API Endpoints ---
@app.get("/", response_class=HTMLResponse)
async def read_root(request: Request, lang: str = Depends(i18n.get_language)):
    return templates.TemplateResponse("index.html", {
        "request": request,
        "welcome_message": i18n.get_translation("welcome_message", lang),
        "recommendation_engine": i18n.get_translation("recommendation_engine", lang)
    })

@app.post("/predict")
async def predict(nutrients: Nutrients, lang: str = Depends(i18n.get_language)):
    data = pd.DataFrame([nutrients.dict()])
    prediction = model.predict(data)[0]
    return {
        i18n.get_translation("predicted_yield", lang): prediction
    }

# --- Authentication Endpoints ---
@app.post("/register", response_model=auth.Token)
def register_user(user: auth.UserCreate, db: Session = Depends(get_db)):
    db_user = auth.get_user(db, username=user.username)
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    
    hashed_password = auth.get_password_hash(user.password)
    db_user = User(username=user.username, hashed_password=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": db_user.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/token", response_model=auth.Token)
def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = auth.authenticate_user(db, form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/users/me/")
def read_users_me(current_user: User = Depends(auth.get_current_user)):
    return {"username": current_user.username, "id": current_user.id}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
