from fastapi import APIRouter, HTTPException
from pytz import timezone
from datetime import datetime
from dotenv import load_dotenv
import os

from models.status import StatusOverrideRequest, StatusResponse
from utils.database import get_database

load_dotenv()

router = APIRouter()

async def calculate_online_status():
    """
    Calculates online status based on timezone and business hours.
    """
    tz = timezone(os.getenv("STATUS_TIMEZONE", "America/Manaus"))
    open_hour = int(os.getenv("STATUS_OPEN_HOUR", "8"))
    close_hour = int(os.getenv("STATUS_CLOSE_HOUR", "22"))
    open_days = [int(d) for d in os.getenv("STATUS_OPEN_DAYS", "0,1,2,3,4,5").split(",")]
    
    now = datetime.now(tz)
    current_day = now.weekday()
    current_hour = now.hour
    
    # Check if it's a business day
    if current_day not in open_days:
        return False
    
    # Check if it's within business hours
    if current_hour < open_hour or current_hour >= close_hour:
        return False
    
    return True

async def get_override_status(db):
    """
    Checks if there's a manual override in the database.
    """
    override_collection = db["status_override"]
    override = await override_collection.find_one({"_id": "current"})
    
    if override and override.get("forced") != "auto":
        return override.get("forced") == "online"
    
    return None

@router.get("/status", response_model=StatusResponse)
async def get_status():
    """
    Get current online status based on timezone, business hours, and manual override.
    """
    db = await get_database()
    
    # Check for manual override
    override = await get_override_status(db)
    
    if override is not None:
        online = override
    else:
        online = await calculate_online_status()
    
    tz = timezone(os.getenv("STATUS_TIMEZONE", "America/Manaus"))
    now = datetime.now(tz)
    
    return StatusResponse(
        online=online,
        timezone=str(tz),
        current_time=now.strftime("%Y-%m-%d %H:%M:%S %Z")
    )

@router.post("/status/override")
async def override_status(request: StatusOverrideRequest):
    """
    Override online status manually. Requires admin token.
    """
    if request.token != os.getenv("STATUS_ADMIN_TOKEN"):
        raise HTTPException(status_code=403, detail="Invalid token")
    
    db = await get_database()
    override_collection = db["status_override"]
    
    await override_collection.update_one(
        {"_id": "current"},
        {"$set": {"forced": request.forced}},
        upsert=True
    )
    
    return {"success": True, "forced": request.forced}
