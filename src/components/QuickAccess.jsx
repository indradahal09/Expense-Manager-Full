import { useContext } from "react"
import { openForm } from "./Context"

export default function QuickAccess() {
    const [setOpenedIncome, setOpenedExpense] = useContext(openForm);

    return (
        <div className="h-[16vh] w-full bg-[#1b1b19] p-2 rounded-[8px] flex flex-col gap-2">
            <div className="border-b-2 border-white text-white">
                <h2>Quick Acces</h2>
            </div>

            <div className="flex justify-between">
                <div onClick={() => setOpenedIncome(true)} className="bg-[#29282b] h-[55px] w-1/2 flex items-center justify-center rounded-l-[8px] cursor-pointer">
                    <button className="text-white items-center justify-center flex gap-5 cursor-pointer">
                        <svg className="h-[40px] w-[40px]" stroke="#00ff00" fill="#00ff00" stroke-width="0" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg" width="96" height="96"><path d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z"/></svg>

                        New Income
                    </button>
                </div>

                <div onClick={() => setOpenedExpense(true)} className="bg-[#29282b] h-[55px] w-1/2 flex items-center justify-center rounded-r-[8px] cursor-pointer">
                    <button className="text-white items-center justify-center flex gap-5 cursor-pointer">
                        <svg className="h-[40px] w-[40px]" stroke="#ff0000" fill="#ff0000" stroke-width="0" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg" width="96" height="96"><path d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z"/></svg>

                        New Expense
                    </button>
                </div>
            </div>
        </div>
    )
}