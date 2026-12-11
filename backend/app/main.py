
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app import models
from app.routers.auth import router as auth_router

# Membuat tabel database secara otomatis
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="SIPDAA API",
    description="Sistem Informasi Pengelolaan Dokumen Administrasi Akademik",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth_router)

@app.get("/")
def home():
    return {
        "message": "SIPDAA API berhasil dijalankan",
        "status": "connected"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "SIPDAA"
    }
