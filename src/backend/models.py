from sqlmodel import SQLModel, Field
from pydantic import BaseModel

class Income(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    subject: str
    date: str | None
    amount: int 

class Expense(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    subject: str
    date: str | None
    amount: int 

class IncomeInput(BaseModel):
    subject: str
    date: str | None
    amount: int

class IncomeOutput(BaseModel):
    subject: str
    date: str | None
    amount: int

class ExpenseInput(BaseModel):
    subject: str
    date: str | None
    amount: int

class ExpenseOutput(BaseModel):
    subject: str
    date: str | None
    amount: int