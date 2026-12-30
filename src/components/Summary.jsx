import { useEffect, useState } from "react"
import axios from 'axios'

export default function Summary() {
    const [expenseArray, setExpenseArray] = useState([]);
    const [incomeArray, setIncomeArray] = useState([]);
    const [totalExpense, setTotalExpense] = useState(0);
    const [totalIncome, setTotalIncome] = useState(0);

    useEffect(() => {
        async function getData() {
            await axios.get('https://expensemanager-6xdx.onrender.com/getexpense')
                .then((res) => {
                    setExpenseArray(res.data)
                })
        }

        getData()
    }, [expenseArray])

    useEffect(() => {
        async function getData() {
            await axios.get('https://expensemanager-6xdx.onrender.com/getincome')
                .then((res) => {
                    setIncomeArray(res.data)
                })
        }

        getData()
    }, [incomeArray])

    useEffect(() => {
        async function getData() {
            await axios.get('https://expensemanager-6xdx.onrender.com/calculate_expense')
                .then((res) => {
                    setTotalExpense(res.data);
                })
        }

        getData()
    }, [expenseArray])

    useEffect(() => {
        async function getData() {
            await axios.get('https://expensemanager-6xdx.onrender.com/calculate_income')
                .then((res) => {
                    setTotalIncome(res.data);
                })
        }

        getData();
    }, [incomeArray])

    return (
        <div className="h-[28vh] w-full flex gap-10 justify-between">
            <div className="h-full w-[35vw] bg-[#1b1b19] text-white p-3 rounded-[8px]">
                <h2 className="font-bold text-[19px] border-b-2 border-green-700">Recent Income</h2>

                <div className="flex text-white justify-between ">
                    <h2 className="border-white w-[20vw] font-bold">Subject</h2>
                    <h2 className="border-white w-[14vw] font-bold">Date</h2>
                    <h2 className="border-white w-[8vw] font-bold">Amount</h2>
                </div>

                <div>
                    {
                        incomeArray.map((income, id) => {
                            return (
                                <div key={id} className="flex justify-between">
                                    <div className=" text-[13px] w-[20vw] uppercase">{income.subject}</div>
                                    <div className=" text-[13px] w-[14vw] uppercase">{income.date}</div>
                                    <div className="text-[13px]  w-[8vw] uppercase">{income.amount}</div>
                                </div>
                            )
                        })
                    }
                </div>
                <div className="flex justify-between">
                    <div>
                        Total Amount:
                    </div>

                    <div>
                        {totalIncome}
                    </div>
                </div>
            </div>

            <div className="h-full w-[35vw] bg-[#1b1b19] text-white p-3 rounded-[8px]">
                <h2 className="font-bold text-[19px] border-b-2 border-red-700">Recent Expense</h2>

                <div className="flex text-white justify-between ">
                    <h2 className="border-white w-[20vw] font-bold">Subject</h2>
                    <h2 className="border-white w-[14vw] font-bold">Date</h2>
                    <h2 className="border-white w-[8vw] font-bold">Amount</h2>
                </div>

                <div>
                    {
                        expenseArray.map((expense, id) => {
                            return (
                                <div key={id} className="flex justify-between">
                                    <div className=" text-[13px] w-[20vw] uppercase">{expense.subject}</div>
                                    <div className=" text-[13px] w-[14vw] uppercase">{expense.date}</div>
                                    <div className="text-[13px]  w-[8vw] uppercase">{expense.amount}</div>
                                </div>
                            )
                        })
                    }
                </div>

                <div className="flex justify-between">
                    <div>
                        Total Amount:
                    </div>

                    <div>
                        {totalExpense}
                    </div>
                </div>
            </div>
        </div>
    )
}
