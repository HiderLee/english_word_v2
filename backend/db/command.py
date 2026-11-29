from db import AsyncSession
from db.models import WordsTable
from schemas import WordFront, WordDB, WordQuiz
from sqlalchemy import select, delete, or_, case, func
from datetime import date, timedelta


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

async def updateStage_DB(session:AsyncSession, word_id:int, stage_num:int):
    word = await session.get(WordsTable, word_id)
    word.stage = stage_num
    await session.commit()
    await session.refresh(word)
    return WordDB.model_validate(word)

async def getQuizDB(session:AsyncSession):
    """    review_days = case(
        (WordsTable.stage == 1, 1),
        (WordsTable.stage == 2, 3),
        (WordsTable.stage == 3, 8),
        (WordsTable.stage == 4, 15),
        (WordsTable.stage == 5, 30),
        else_=999999
    )"""
    
    review_days = case(
        (WordsTable.stage == 1, 0),
        (WordsTable.stage == 2, 0),
        (WordsTable.stage == 3, 0),
        (WordsTable.stage == 4, 0),
        (WordsTable.stage == 5, 0),
        else_=999999
    )
    

    stmt = select(WordsTable).where(
        WordsTable.last_reviewed + review_days <= date.today()
    )
    result_stmt = await session.execute(stmt)
    result_list = result_stmt.scalars().all()
    stages_dict = {f"stage_{i}":[] for i in range(1,6)}
    for coloumn in result_list:
        stages_dict[f"stage_{coloumn.stage}"].append(WordQuiz.model_validate(coloumn))
        
    stmt_count = (
        select(
            WordsTable.stage,
            func.count(WordsTable.id)
        )
        .group_by(WordsTable.stage)
    )
    count_result = await session.execute(stmt_count)
    counts_dict = {f"total_stage_{i}": 0 for i in range(1, 6)}
    for stage, count in count_result.all():
        counts_dict[f"total_stage_{stage}"] = count
    return {**counts_dict, **stages_dict}

async def updateQuizResult_DB(session:AsyncSession, word_id:int, iscorrect:int):
    word = await session.get(WordsTable, word_id)
    if iscorrect:
        word.correct_num += 1
        if word.stage != 5:
            word.stage += 1
    else:
        word.incorrect_num += 1
        if word.stage !=1:
            if word.stage == 5:
                word.stage = 2
            else:
                word.stage -=1
        
    word.last_reviewed = date.today()
    await session.commit()
    await session.refresh(word)
    return word