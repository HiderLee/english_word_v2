from fastapi import APIRouter, Depends, Body
from typing import Annotated
from db import get_db, AsyncSession
from db.command import uploadWord_DB
from schemas import WordFront

router = APIRouter(prefix="/post")

@router.post("/word")
async def uploadWord(session:Annotated[AsyncSession, Depends(get_db)],
    word:Annotated[WordFront, Body()]):
    return await uploadWord_DB(session=session, word=word)
