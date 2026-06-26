from fastapi import APIRouter, HTTPException
from datetime import datetime
from bson import ObjectId

from models.review import ReviewCreate, ReviewResponse
from utils.database import get_database
from utils.cpf_validator import validate_cpf, hash_cpf
from utils.email import send_review_email

router = APIRouter()

@router.post("/reviews", response_model=dict)
async def create_review(review: ReviewCreate):
    """
    Create a new review and send email notification.
    """
    # Validate CPF
    if not validate_cpf(review.cpf):
        raise HTTPException(status_code=400, detail="Invalid CPF")
    
    # Hash CPF for LGPD compliance
    cpf_hash = hash_cpf(review.cpf)
    
    db = await get_database()
    reviews_collection = db["reviews"]
    
    # Create review document
    review_doc = {
        "name": review.name,
        "rating": review.rating,
        "message": review.message,
        "cpf_hash": cpf_hash,
        "createdAt": datetime.utcnow()
    }
    
    result = await reviews_collection.insert_one(review_doc)
    
    # Send email notification
    await send_review_email(
        name=review.name,
        rating=review.rating,
        message=review.message,
        cpf_hash=cpf_hash
    )
    
    return {
        "success": True,
        "id": str(result.inserted_id),
        "message": "Review created successfully"
    }

@router.get("/reviews")
async def get_reviews(limit: int = 50):
    """
    Get the most recent reviews.
    """
    db = await get_database()
    reviews_collection = db["reviews"]
    
    reviews = await reviews_collection.find().sort("createdAt", -1).limit(limit).to_list(length=limit)
    
    # Convert ObjectId to string and format dates
    formatted_reviews = []
    for review in reviews:
        review_dict = {
            "_id": str(review["_id"]),
            "name": review["name"],
            "rating": review["rating"],
            "message": review["message"],
            "createdAt": review["createdAt"]
        }
        formatted_reviews.append(review_dict)
    
    return formatted_reviews
