import Chart from "./Chart";

export default function MonthlyReport() {
    return (
        <div className="w-full h-[30vh] text-white bg-[#1b1b19] rounded-[8px] p-2">
            <div className="border-b-2 border-white ">
                <h2>Monthly Report</h2>
            </div>

            <div className="h-[20vh]">
                <Chart />
            </div>
        </div>
    )
}