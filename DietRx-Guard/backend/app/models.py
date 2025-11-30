from sqlalchemy import Column, Integer, String, ForeignKey, Table, Float, DateTime, Text, JSON
from sqlalchemy.orm import relationship
from .database import Base
from datetime import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    full_name = Column(String)
    medications = Column(JSON)  # List of medication names
    
    scans = relationship("ScanHistory", back_populates="user")

class ScanHistory(Base):
    __tablename__ = "scan_history"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    dish_name = Column(String)
    image_path = Column(String, nullable=True)
    ingredients = Column(JSON)
    risk_level = Column(String) # Low, Moderate, High
    interaction_score = Column(Float)
    timestamp = Column(DateTime, default=datetime.utcnow)
    
    user = relationship("User", back_populates="scans")
    details = relationship("InteractionDetail", back_populates="scan")

class InteractionDetail(Base):
    __tablename__ = "interaction_details"
    
    id = Column(Integer, primary_key=True, index=True)
    scan_id = Column(Integer, ForeignKey("scan_history.id"))
    medication = Column(String)
    ingredient = Column(String)
    severity = Column(String)
    description = Column(Text)
    
    scan = relationship("ScanHistory", back_populates="details")
