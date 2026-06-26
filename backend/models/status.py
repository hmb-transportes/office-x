from pydantic import BaseModel

class StatusOverrideRequest(BaseModel):
    forced: str = Field(..., pattern="^(online|offline|auto)$")
    token: str = Field(...)

class StatusResponse(BaseModel):
    online: bool
    timezone: str
    current_time: str
