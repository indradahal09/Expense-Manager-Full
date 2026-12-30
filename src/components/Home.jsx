import MonthlyReport from "./MonthlyReport";
import QuickAccess from "./QuickAccess";
import Summary from "./Summary";


export default function Home() {

    return (
        <div className="h-[87vh] w-[78vw] bg-black py-10 px-4 flex flex-col gap-5">
            <Summary />
            <QuickAccess />
            <MonthlyReport />
        </div>
    )
}