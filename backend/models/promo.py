from pydantic import BaseModel, Field

class PromoCheckRequest(BaseModel):
    cpf: str = Field(..., min_length=11, max_length=11)

class PromoCheckResponse(BaseModel):
    eligible: bool
    price: float
    message: str

class PromoClaimRequest(BaseModel):
    cpf: str = Field(..., min_length=11, max_length=11)

class PromoClaimResponse(BaseModel):
    success: bool
    coupon: Optional[str] = None
    message: str
