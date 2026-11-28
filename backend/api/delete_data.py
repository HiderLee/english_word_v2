from fastapi import APIRouter, Depends, Query
from db import AsyncSession, get_db
from db.command import deleteWord_DB
from typing import Annotated

router = APIRouter(prefix="/delete")

@router.delete("/word")
async def deleteWord(id:Annotated[int, Query()],
    session:Annotated[AsyncSession, Depends(get_db)]):
    return await deleteWord_DB(session=session, word_id = id)