import secrets
from fastapi import APIRouter, HTTPException
from datetime import datetime

from models.promo import PromoCheckRequest, PromoCheckResponse, PromoClaimRequest, PromoClaimResponse
from utils.database import get_database
from utils.cpf_validator import validate_cpf, hash_cpf

router = APIRouter()

PROMO_PRICE = 35.0
REGULAR_PRICE = 50.0

@router.post("/promo/check", response_model=PromoCheckResponse)
async def check_promo_eligibility(request: PromoCheckRequest):
    """
    Check if a CPF is eligible for the first-time purchase discount.
    """
    # Validate CPF format
    if not validate_cpf(request.cpf):
        raise HTTPException(status_code=400, detail="Invalid CPF")
    
    # Hash CPF for LGPD compliance
    cpf_hash = hash_cpf(request.cpf)
    
    db = await get_database()
    promo_collection = db["promo_redemptions"]
    
    # Check if CPF has already been used
    existing = await promo_collection.find_one({"cpf_hash": cpf_hash})
    
    if existing:
        return PromoCheckResponse(
            eligible=False,
            price=REGULAR_PRICE,
            message="Este CPF já foi utilizado na promoção. O preço regular é R$ 50,00."
        )
    
    return PromoCheckResponse(
        eligible=True,
        price=PROMO_PRICE,
        message="Você é elegível para o desconto de primeira compra! Pague apenas R$ 35,00."
    )

@router.post("/promo/claim", response_model=PromoClaimResponse)
async def claim_promo_discount(request: PromoClaimRequest):
    """
    Claim the promo discount and generate a unique coupon.
    """
    # Validate CPF format
    if not validate_cpf(request.cpf):
        raise HTTPException(status_code=400, detail="Invalid CPF")
    
    # Hash CPF for LGPD compliance
    cpf_hash = hash_cpf(request.cpf)
    
    db = await get_database()
    promo_collection = db["promo_redemptions"]
    
    # Check if CPF has already been used
    existing = await promo_collection.find_one({"cpf_hash": cpf_hash})
    
    if existing:
        return PromoClaimResponse(
            success=False,
            message="Este CPF já foi utilizado na promoção."
        )
    
    # Generate unique coupon
    coupon_code = f"OFX35-{secrets.token_hex(3).upper()}"
    
    # Store redemption
    await promo_collection.insert_one({
        "cpf_hash": cpf_hash,
        "coupon": coupon_code,
        "claimedAt": datetime.utcnow()
    })
    
    return PromoClaimResponse(
        success=True,
        coupon=coupon_code,
        message="Cupom gerado com sucesso! Use este código no WhatsApp."
    )
