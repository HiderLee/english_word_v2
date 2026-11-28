from sqlalchemy.orm import DeclarativeBase, mapped_column, Mapped
from sqlalchemy import CheckConstraint
from datetime import date

class Base(DeclarativeBase):
    pass
class WordsTable(Base):
    __tablename__ = "WordsTable"
    __table_args__ = (
        CheckConstraint("stage >= 1 AND stage <= 5", name="check_stage_range"),
    )
    
    id : Mapped[int] = mapped_column(primary_key=True)
    word:Mapped[str]
    meaning:Mapped[str]
    last_reviewed: Mapped[date] = mapped_column(default=date.today)
    created_day: Mapped[date] = mapped_column(default=date.today)
    correct_num: Mapped[int] = mapped_column(default=0)
    incorrect_num: Mapped[int] = mapped_column(default=0)
    stage: Mapped[int] = mapped_column(default=1)