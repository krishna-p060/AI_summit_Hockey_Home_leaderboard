from fastapi import FastAPI, APIRouter
from fastapi.responses import StreamingResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List
import uuid
from datetime import datetime, timezone
import io
from openpyxl import Workbook

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")


# Models
class PlayerCreate(BaseModel):
    name: str
    score: int
    email: str
    phone: str
    consent: bool


class Player(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    score: int
    email: str
    phone: str
    consent: bool
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


@api_router.get("/")
async def root():
    return {"message": "Hockey Home AI Summit Leaderboard API"}


@api_router.post("/players", response_model=Player)
async def add_player(input_data: PlayerCreate):
    player = Player(**input_data.model_dump())
    doc = player.model_dump()
    await db.players.insert_one(doc)
    return player


@api_router.get("/players", response_model=List[Player])
async def get_players():
    players = await db.players.find({}, {"_id": 0}).sort("score", -1).to_list(10000)
    return players


@api_router.delete("/players")
async def reset_players():
    result = await db.players.delete_many({})
    return {"deleted_count": result.deleted_count}


@api_router.get("/players/export")
async def export_players():
    players = await db.players.find({}, {"_id": 0}).sort("score", -1).to_list(10000)

    wb = Workbook()
    ws = wb.active
    ws.title = "Leaderboard"

    # Header row
    headers = ["Rank", "Name", "Score", "Email", "Phone", "Consent"]
    for col, header in enumerate(headers, 1):
        cell = ws.cell(row=1, column=col, value=header)
        cell.font = cell.font.copy(bold=True)

    # Data rows
    for rank, player in enumerate(players, 1):
        ws.cell(row=rank + 1, column=1, value=rank)
        ws.cell(row=rank + 1, column=2, value=player.get("name", ""))
        ws.cell(row=rank + 1, column=3, value=player.get("score", 0))
        ws.cell(row=rank + 1, column=4, value=player.get("email", ""))
        ws.cell(row=rank + 1, column=5, value=player.get("phone", ""))
        ws.cell(row=rank + 1, column=6, value="Yes" if player.get("consent") else "No")

    # Auto-width columns
    for col in ws.columns:
        max_len = max(len(str(cell.value or "")) for cell in col)
        ws.column_dimensions[col[0].column_letter].width = max_len + 4

    buffer = io.BytesIO()
    wb.save(buffer)
    buffer.seek(0)

    return StreamingResponse(
        buffer,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": "attachment; filename=leaderboard.xlsx"},
    )


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
