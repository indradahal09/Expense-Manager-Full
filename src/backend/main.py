from fastapi import FastAPI, Depends
from sqlmodel import SQLModel, Session, select, create_engine, Field, delete
from contextlib import asynccontextmanager
from pydantic import BaseModel
from models import Income, Expense, IncomeInput, IncomeOutput, ExpenseInput, ExpenseOutput
from fastapi.middleware.cors import CORSMiddleware
import datetime

origins = [
    "http://localhost:5173",
    "https://expense-manager-q9je.onrender.com/",
    "https://expense-manager-q9je.onrender.com"
]

@asynccontextmanager
async def on_startup(app: FastAPI):
    create_db_and_tables()
    yield

file_name = 'sqlite:///expensetracker.db'
connect_args = {'check_same_thread': False}
engine = create_engine(file_name, connect_args=connect_args)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

async def get_session():
    with Session(engine) as s:
        yield s

app = FastAPI(lifespan=on_startup)

app.add_middleware(
    CORSMiddleware,
    allow_origins= origins,
    allow_credentials= True,
    allow_headers= ["*"],
    allow_methods= ['*']
)

@app.post('/addincome')
async def add_income(income_input: IncomeInput, session: Session = Depends(get_session)):
    new_income_input = Income(subject=income_input.subject, date=income_input.date, amount=income_input.amount)

    session.add(new_income_input)
    session.commit()
    session.refresh(new_income_input)

    return 'income added successfully'

@app.post('/addexpense')
async def add_expense(expense_input: ExpenseInput, session: Session = Depends(get_session)):
    new_expense_input = Expense(subject=expense_input.subject, date=expense_input.date, amount=expense_input.amount)

    session.add(new_expense_input)
    session.commit()
    session.refresh(new_expense_input)

    return 'expense added successfullly'


@app.get('/getincome', response_model=list[IncomeOutput])
async def get_income(session: Session = Depends(get_session)):
    income_list = session.exec(select(Income)).all()
    income = income_list[-3:]

    if not income:
        return []

    return income

@app.get('/getexpense', response_model=list[ExpenseOutput])
async def get_expense( session: Session = Depends(get_session)):
    expense_list = session.exec(select(Expense)).all()
    expense = expense_list[-3:]

    if not expense:
        return []

    return expense

@app.get('/filteredincome/{date}', response_model=list[IncomeOutput])
async def get_filtered_income(date: str, session : Session = Depends(get_session)):
    income = session.exec(select(Income).where(date == Income.date)).all()

    if not income:
        return []

    return income

@app.get('/filteredexpense/{date}', response_model=list[ExpenseOutput])
async def get_filtered_expense(date: str, session: Session = Depends(get_session)):
    expense = session.exec(select(Expense).where(Expense.date == date).limit(3)).all()

    if not expense:
        return []

    return expense

@app.get('/calculate_expense')
async def calculate_expense(session: Session = Depends(get_session)):
    expense_list = session.exec(select(Expense.amount)).all()

    total_expense = 0
    for i in expense_list:
        total_expense += i

    return total_expense

@app.get('/calculate_income')
async def calculate_income(session: Session = Depends(get_session)):
    income_list = session.exec(select(Income.amount)).all()

    total_income = 0
    for i in income_list:
        total_income += i

    return total_income

@app.get('/{month}/expense')
async def get_this_month(month:str, session: Session = Depends(get_session)):
    expense_list = session.exec(select(Expense)).all()
    janExp = 0
    febExp = 0
    marExp = 0
    aprExp = 0
    mayExp = 0
    junExp = 0
    julExp = 0
    augExp = 0
    sepExp = 0
    octExp = 0
    novExp = 0
    decExp = 0

    for i in expense_list:
        dateString = i.date
        
        if(dateString):
            date = datetime.datetime.strptime(dateString, '%Y-%m-%d')
            monthDb = date.strftime('%b')
        
        if(monthDb == 'Jan'):
            janExp += i.amount

        elif(monthDb == 'Feb'):
            febExp += i.amount

        elif(monthDb == 'Mar'):
            marExp += i.amount

        elif(monthDb == 'Apr'):
            aprExp += i.amount

        elif(monthDb == 'May'):
            mayExp += i.amount

        elif(monthDb == 'Jun'):
            junExp += i.amount

        elif(monthDb == 'Jul'):
            julExp += i.amount
        
        elif(monthDb == 'Aug'):
            augExp += i.amount

        elif(monthDb == 'Sep'):
            sepExp += i.amount

        elif(monthDb == 'Oct'):
            octExp += i.amount

        elif(monthDb == 'Nov'):
            novExp += i.amount

        else:
            decExp += i.amount

    if(month == 'Jan'):
        return janExp

    elif(month == 'Feb'):
        return febExp

    elif(month == 'Mar'):
        return marExp

    elif(month == 'Apr'):
        return aprExp

    elif(month == 'May'):
        return mayExp

    elif(month == 'Jun'):
        return junExp

    elif(month == 'Jul'):
        return julExp
    
    elif(month == 'Aug'):
        return augExp

    elif(month == 'Sep'):
        return sepExp

    elif(month == 'Oct'):
        return octExp

    elif(month == 'Nov'):
        return novExp

    else:
        return decExp

@app.get('/delete/all')
async def delete_all_data(session: Session = Depends(get_session)):
    expenses = session.exec(delete(Expense))
    incomes = session.exec(delete(Income))

    session.commit()

    return 'delted all data'
