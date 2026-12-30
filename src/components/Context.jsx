import { createContext, useState } from "react";

export const openForm = createContext(null);
export function FormContext({children}) {
    const [openedIncome, setOpenedIncome] = useState(false);
    const [openedExpense, setOpenedExpense] = useState(false);

    return (
        <openForm.Provider value={[setOpenedIncome, setOpenedExpense,  openedIncome, openedExpense]}>
            {children}
        </openForm.Provider>
    )
}   