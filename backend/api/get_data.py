from fastapi import APIRouter, Depends
from db import AsyncSession, get_db
from db.command import getWords_DB, getQuizDB
from typing import Annotated

router = APIRouter(prefix="/get")

@router.get("/words")
async def getWords(session:Annotated[AsyncSession, Depends(get_db)]):
    return await getWords_DB(session = session)


@router.get("/quiz")
async def getQuiz(session:Annotated[AsyncSession, Depends(get_db)]):
    return await getQuizDB(session=session)