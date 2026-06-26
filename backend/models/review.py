from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional

class ReviewCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    rating: int = Field(..., ge=1, le=5)
    message: str = Field(..., min_length=10, max_length=1000)
    cpf: str = Field(..., min_length=11, max_length=11)

class ReviewResponse(BaseModel):
    id: Optional[str] = None
    name: str
    rating: int
    message: str
    cpf_hash: str
    createdAt: datetime
