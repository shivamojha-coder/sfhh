from sqlalchemy import Column, String, Text, Boolean, Float, ForeignKey, DateTime
from sqlalchemy.types import JSON
import uuid
from datetime import datetime
from database import Base

def generate_uuid():
    return str(uuid.uuid4())


class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=generate_uuid)
    email = Column(String(320), unique=True, nullable=False, index=True)
    username = Column(String(150), unique=True, nullable=False, index=True)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class Paper(Base):
    __tablename__ = "papers"

    id = Column(String, primary_key=True, default=generate_uuid)
    user_id = Column(String, ForeignKey("users.id"), nullable=True)
    title = Column(String(1000), nullable=True)
    authors = Column(JSON, nullable=True) # Array of text in postgres, mapped to JSON for sqlite convenience
    abstract = Column(Text, nullable=True)
    extracted_text = Column(Text, nullable=True)
    file_path = Column(Text, nullable=True)
    status = Column(String(50), default="processing") # uploaded, processing, ready, failed
    created_at = Column(DateTime, default=datetime.utcnow)

class Workflow(Base):
    __tablename__ = "workflows"

    id = Column(String, primary_key=True, default=generate_uuid)
    paper_id = Column(String, ForeignKey("papers.id"), nullable=True)
    name = Column(String(255), nullable=True)
    dag_data = Column(JSON, nullable=True)
    is_template = Column(Boolean, default=False)
    forked_from = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class Citation(Base):
    __tablename__ = "citations"

    id = Column(String, primary_key=True, default=generate_uuid)
    paper_id = Column(String, ForeignKey("papers.id"), nullable=True)
    claim_text = Column(Text, nullable=True)
    cited_paper_title = Column(String(1000), nullable=True)
    validation_status = Column(String(50), nullable=True) # verified, hallucinated, mixed
    confidence_score = Column(Float, nullable=True)
    retraction_notice_url = Column(String(500), nullable=True)

class Query(Base):
    __tablename__ = "queries"

    id = Column(String, primary_key=True, default=generate_uuid)
    paper_id = Column(String, ForeignKey("papers.id"), nullable=True)
    query_text = Column(Text, nullable=True)
    response_text = Column(Text, nullable=True)
    agent_used = Column(String(50), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
