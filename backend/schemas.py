from pydantic import BaseModel, ConfigDict
from datetime import date


class WordFront(BaseModel):
    word:str
    meaning:str

class WordQuiz(WordFront):
    model_config = ConfigDict(from_attributes=True)
    id :int

class WordDB(WordQuiz):
    model_config = ConfigDict(from_attributes=True)

    
    last_reviewed: date
    created_day: date
    correct_num: int
    incorrect_num: int
    stage: int