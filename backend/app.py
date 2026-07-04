from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.prediction import router as prediction_router
from routes.chat import router as chat_router

app = FastAPI(
    title="XThermal AI Copilot API"
)

# ===========================
# CORS Configuration
# ===========================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],          # Allow all origins during development
    allow_credentials=False,      # Must be False when using "*"
    allow_methods=["*"],
    allow_headers=["*"],
)

# ===========================
# Register Routes
# ===========================

app.include_router(prediction_router)
app.include_router(chat_router)