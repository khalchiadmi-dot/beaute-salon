from fastapi import FastAPI, Depends, HTTPException, Header, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional
import os
import shutil
import uuid
import models
from database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="API Beaute Salon")

# Dossier local pour stocker les photos ajoutées depuis l'Admin
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


ADMIN_SECRET = "asmae"

class RendezVousCreate(BaseModel):
    nom_complet: str
    telephone: str
    prestation: str
    message: Optional[str] = ""

@app.get("/")
def root():
    return {"status": "API Salon opérationnelle"}

# --- RENDEZ-VOUS ---
@app.post("/api/rendez-vous")
def create_rendez_vous(rdv: RendezVousCreate, db: Session = Depends(get_db)):
    nouveau_rdv = models.RendezVous(
        nom_complet=rdv.nom_complet,
        telephone=rdv.telephone,
        prestation=rdv.prestation,
        message=rdv.message,
    )
    db.add(nouveau_rdv)
    db.commit()
    db.refresh(nouveau_rdv)
    return {"message": "Demande enregistrée avec succès", "id": nouveau_rdv.id}

@app.get("/api/admin/rendez-vous")
def get_all_rendez_vous(x_admin_pass: str = Header(None), db: Session = Depends(get_db)):
    if x_admin_pass != ADMIN_SECRET:
        raise HTTPException(status_code=401, detail="Mot de passe incorrect")
    return db.query(models.RendezVous).order_by(models.RendezVous.created_at.desc()).all()

@app.delete("/api/admin/rendez-vous/{rdv_id}")
def delete_rendez_vous(rdv_id: int, x_admin_pass: str = Header(None), db: Session = Depends(get_db)):
    if x_admin_pass != ADMIN_SECRET:
        raise HTTPException(status_code=401, detail="Mot de passe incorrect")
    rdv = db.query(models.RendezVous).filter(models.RendezVous.id == rdv_id).first()
    if not rdv:
        raise HTTPException(status_code=404, detail="Rendez-vous introuvable")
    db.delete(rdv)
    db.commit()
    return {"message": "Rendez-vous supprimé"}

# --- GALERIE PHOTOS ---
@app.get("/api/photos")
def list_photos(db: Session = Depends(get_db)):
    return db.query(models.Photo).order_by(models.Photo.created_at.desc()).all()

@app.post("/api/admin/photos")
def upload_photo(
    titre: str = Form(...),
    file: UploadFile = File(...),
    x_admin_pass: str = Header(None),
    db: Session = Depends(get_db)
):
    if x_admin_pass != ADMIN_SECRET:
        raise HTTPException(status_code=401, detail="Mot de passe incorrect")
    ext = os.path.splitext(file.filename)[1] or ".jpg"
    unique_name = f"{uuid.uuid4().hex}{ext}"
    file_path = os.path.join(UPLOAD_DIR, unique_name)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    nouvelle_photo = models.Photo(titre=titre, filename=unique_name)
    db.add(nouvelle_photo)
    db.commit()
    db.refresh(nouvelle_photo)
    return nouvelle_photo

@app.delete("/api/admin/photos/{photo_id}")
def delete_photo(photo_id: int, x_admin_pass: str = Header(None), db: Session = Depends(get_db)):
    if x_admin_pass != ADMIN_SECRET:
        raise HTTPException(status_code=401, detail="Mot de passe incorrect")
    photo = db.query(models.Photo).filter(models.Photo.id == photo_id).first()
    if not photo:
        raise HTTPException(status_code=404, detail="Photo introuvable")
    file_path = os.path.join(UPLOAD_DIR, photo.filename)
    if os.path.exists(file_path):
        os.remove(file_path)
    db.delete(photo)
    db.commit()
    return {"message": "Photo supprimée"}
