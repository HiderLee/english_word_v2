from fastapi import APIRouter, Depends, Query
from db import AsyncSession, get_db
from db.command import (updateMeaning_DB,
    updateCorrectNum_DB, updateIncorrectNum_DB, updateQuizResult_DB,updateStage_DB)
from typing import Annotated



router = APIRouter(prefix="/update")

@router.patch("/meaning/")
async def updateMeaning(session:Annotated[AsyncSession, Depends(get_db)],
    id:Annotated[int, Query()], meaning:Annotated[str, Query()]):
    return await updateMeaning_DB(session=session, word_id=id, meaning=meaning)


@router.patch("/correct_num/")
async def updateCorrectNum(session:Annotated[AsyncSession, Depends(get_db)],
    id:Annotated[int, Query()], num:Annotated[int, Query()]):
    return await updateCorrectNum_DB(session=session, word_id=id, num=num)

@router.patch("/incorrect_num/")
async def updateIncorrectNum(session:Annotated[AsyncSession, Depends(get_db)],
    id:Annotated[int, Query()], num:Annotated[int, Query()]):
    return await updateIncorrectNum_DB(session=session, word_id=id, num=num)

@router.patch("/stage/")
async def updateStage(session:Annotated[AsyncSession, Depends(get_db)],
    id:Annotated[int, Query()], num:Annotated[int, Query()]):
    return await updateStage_DB(session=session, word_id=id, stage_num = num)

@router.put("/QuizResult/")
async def updateQuizResult(session:Annotated[AsyncSession, Depends(get_db)], 
    id:Annotated[int, Query()], iscorrect:Annotated[bool, Query()]):
    return await updateQuizResult_DB(session=session, word_id=id, iscorrect=iscorrect)