import { useContext, useState } from "react"
import { openForm } from "./Context"
import axios from "axios";

export default function AddExpense() {
    const [,setOpenedExpense,,openedExpense] = useContext(openForm);
    const [subject, setSubject] = useState('');
    const [date, setDate] = useState('');
    const [amount, setAmount] = useState(null);

    const expenseObject = {
        subject,
        date,
        amount
    }
    
    function getSubject(e) {
        let sub = e.target.value;
        setSubject(sub);
    }

    function getDate(e) {
        let dat = e.target.value;
        setDate(dat);
    }

    function getAmount(e) {
        let amt = e.target.value;
        setAmount(amt);
    }

    function clickAdd(){
        axios.post('https://expensemanager-6xdx.onrender.com/addexpense', expenseObject)
            .then((res) => {
                console.log(res.data);
            })
        
        setSubject('');
        setAmount('');
        setDate('');
    }

    return (
        <div className={`${openedExpense ? '' : 'hidden'} h-screen w-screen border-2 z-100 bg-black fixed flex items-center justify-center`}>

            <div className="text-black h-[50vh] w-[50vw] border-2 flex flex-col gap-5 bg-[#F8FAFC] p-4 relative">

                <div className="absolute h-[50px] w-[50px] bg-red-700 -top-13 -right-0 flex gap-2 cursor-pointer justify-center items-center" onClick={() => setOpenedExpense(false)}>
                    <div className="h-[40px] w-[2px] bg-white absolute left-6 top-1 -rotate-45"></div>
                    <div className="h-[40px] w-[2px] bg-white absolute left-6 top-1 rotate-45 "></div>
                </div>

                <input value={subject} className="border-black border-2 h-[6vh] p-2 py-6" type="text" placeholder="Enter the subject" onChange={getSubject} />

                <input value={date} className="border-black border-2" type="date" onChange={getDate} />

                <input value={amount} className="border-black border-2 p-1" type="number" placeholder="Amount" onChange={getAmount} />

                <button className="bg-[#1E293B] text-white text-[18px] flex items-center justify-center rounded-full w-[80px] h-[50px] p-5 cursor-pointer hover:bg-[#334155] active:bg-[#475569]" onClick={clickAdd}>
                    Add
                </button>
            </div>
        </div>
    )
}
