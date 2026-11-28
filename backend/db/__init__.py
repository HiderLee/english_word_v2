
from sqlalchemy import URL
from sqlalchemy.ext.asyncio import (
    AsyncSession,
    create_async_engine,
    async_sessionmaker
)
from pathlib import Path
from typing import AsyncGenerator
import os


DB_DRIVER = os.getenv("DB_DRIVER", "postgresql+asyncpg")
DB_HOST = os.getenv("DB_HOST", "localhost")
DB_PORT = int(os.getenv("DB_PORT", 5432))
DB_USERNAME = os.getenv("DB_USERNAME", "test")
DB_NAME = os.getenv("DB_NAME", "english_word_v2")

BASE_DIR = Path(__file__).resolve().parent.parent
DB_PASSWORD_PATH = os.getenv(
    "DB_PASSWORD_PATH",
    BASE_DIR / "pw" / "db_pw.txt")

DB_PASSWORD = Path(DB_PASSWORD_PATH).read_text(
    encoding="utf-8"
).strip()

DB_URL = URL.create(
    drivername=DB_DRIVER,
    host=DB_HOST,
    port=DB_PORT,
    database=DB_NAME,
    username=DB_USERNAME,
    password=DB_PASSWORD
)

engine = create_async_engine(
    url=DB_URL,
    echo=True
)

local_sessionmaker = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False
)


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    async with local_sessionmaker() as session:
        yield session
