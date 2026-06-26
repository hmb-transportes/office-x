from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from dotenv import load_dotenv
import os

load_dotenv()

from routers import status, reviews, promo

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    yield
    # Shutdown
    pass

app = FastAPI(
    title="OFX API",
    description="API for OFX institutional website",
    version="1.0.0",
    lifespan=lifespan
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "http://localhost:3000").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(status.router, prefix="/api", tags=["status"])
app.include_router(reviews.router, prefix="/api", tags=["reviews"])
app.include_router(promo.router, prefix="/api", tags=["promo"])

@app.get("/")
async def root():
    return {"message": "OFX API", "version": "1.0.0"}

@app.get("/api/health")
async def health():
    return {"status": "ok"}
