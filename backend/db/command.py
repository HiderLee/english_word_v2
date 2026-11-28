from db import AsyncSession
from db.models import WordsTable
from schemas import WordFront, WordDB


async def uploadWord_DB(session:AsyncSession, word:WordFront) -> WordDB:
    add_word = WordsTable(**word.model_dump())
    session.add(add_word)
    await session.commit()
    await session.refresh(add_word)
    return WordDB.model_validate(add_word)