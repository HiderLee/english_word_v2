from pydantic import BaseModel, ConfigDict
from datetime import date


class WordFront(BaseModel):
    word:str
    meaning:str


class WordDB(WordFront):
    model_config = ConfigDict(from_attributes=True)

    id :int
    last_reviewed: date
    created_day: date
    correct_num: int
    incorrect_num: int
    stage: int