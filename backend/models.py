from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime
from database import Base

class Service(Base):
    __tablename__ = "services"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String(100), unique=True, index=True, nullable=False)
    category = Column(String(80), nullable=False)
    title = Column(String(150), nullable=False)
    duration = Column(String(50), nullable=False)
    price = Column(String(80), nullable=False)
    description = Column(Text, nullable=False)

class RendezVous(Base):
    __tablename__ = "rendez_vous"

    id = Column(Integer, primary_key=True, index=True)
    nom_complet = Column(String(120), nullable=False)
    telephone = Column(String(40), nullable=False)
    prestation = Column(String(120), nullable=False)
    message = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    # Ajoutez la classe Photo à la fin de votre modèle SQLAlchemy existant :
class Photo(Base):
    __tablename__ = "photos"
    id = Column(Integer, primary_key=True, index=True)
    titre = Column(String(120), nullable=False)
    filename = Column(String(255), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

