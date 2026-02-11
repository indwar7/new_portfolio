from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from motor.motor_asyncio import AsyncIOMotorClient
import os
from datetime import datetime, timezone
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Abhay Portfolio API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# MongoDB connection
MONGO_URL = os.environ.get("MONGO_URL")
if not MONGO_URL:
    print("Warning: MONGO_URL not found. Database features will be disabled.")
    db = None
else:
    try:
        client = AsyncIOMotorClient(MONGO_URL)
        DB_NAME = os.environ.get("DB_NAME", "portfolio_db")
        db = client[DB_NAME]
    except Exception as e:
        print(f"Failed to connect to MongoDB: {e}")
        db = None

class ContactMessage(BaseModel):
    name: str
    email: EmailStr
    message: str

@app.get("/api/health")
async def health_check():
    db_status = "connected" if db is not None else "disconnected"
    return {
        "status": "healthy",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "database": db_status
    }

@app.post("/api/contact")
async def submit_contact(contact: ContactMessage):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not configured")
    
    try:
        doc = {
            "name": contact.name,
            "email": contact.email,
            "message": contact.message,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        result = await db.contacts.insert_one(doc)
        return {"success": True, "message": "Message sent successfully!"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/contacts")
async def get_contacts():
    if db is None:
        return {"contacts": [], "warning": "Database not configured"}
        
    contacts = []
    cursor = db.contacts.find({}, {"_id": 0})
    async for doc in cursor:
        contacts.append(doc)
    return {"contacts": contacts}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
