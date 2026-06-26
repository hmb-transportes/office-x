from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
import os

load_dotenv()

class Database:
    client: AsyncIOMotorClient = None
    database = None

    async def connect_to_database(self):
        self.client = AsyncIOMotorClient(os.getenv("MONGO_URL"))
        self.database = self.client[os.getenv("DB_NAME")]
        print("Connected to MongoDB")

    async def close_database(self):
        if self.client:
            self.client.close()
            print("Closed MongoDB connection")

    def get_database(self):
        return self.database

database = Database()

async def get_database():
    return database.get_database()
