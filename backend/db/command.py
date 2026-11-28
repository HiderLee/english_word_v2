from db import AsyncSession
from db.models import WordsTable
from schemas import WordFront, WordDB
from sqlalchemy import select, delete


async def uploadWord_DB(session:AsyncSession, word:WordFront) -> WordDB:
    add_word = WordsTable(**word.model_dump())
    session.add(add_word)
    await session.commit()
    await session.refresh(add_word)
    return WordDB.model_validate(add_word)

async def getWords_DB(session:AsyncSession):
    stmt = select(WordsTable)
    result_stmt = await session.execute(stmt)
    result_list = result_stmt.scalars().all()
    return [WordDB.model_validate(coloumn) for coloumn in result_list]

async def deleteWord_DB(session:AsyncSession, word_id:int):
    stmt = delete(WordsTable).where(WordsTable.id == word_id)
    result = await session.execute(stmt)
    await session.commit()
    return result

async def updateMeaning_DB(session:AsyncSession, word_id:int, meaning:str):
    word = await session.get(WordsTable, word_id)
    word.meaning = meaning
    await session.commit()
    await session.refresh(word)
    return WordDB.model_validate(word)

async def updateCorrectNum_DB(session:AsyncSession, word_id:int, num:int):
    word = await session.get(WordsTable, word_id)
    word.correct_num = num
    await session.commit()
    await session.refresh(word)
    return WordDB.model_validate(word)

async def updateIncorrectNum_DB(session:AsyncSession, word_id:int, num:int):
    word = await session.get(WordsTable, word_id)
    word.incorrect_num = num
    await session.commit()
    await session.refresh(word)
    return WordDB.model_validate(word)