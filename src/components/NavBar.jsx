export default function NavBar() {
    const userName = prompt('Enter your name');

    return (
        <div className="h-screen w-[22vw] flex flex-col items-center bg-[#1b1b19] py-2">
            <div className="flex flex-col items-center justify-center">
                <div className="h-[150px] w-[150px] rounded-full overflow-hidden">
                    <img className="h-full w-full object-cover" src="https://imgs.search.brave.com/Ggz2q4V3UPIaEVuyaRKIf_tU3FGvD8g6xivj0QWiT80/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9waG90/b3N3ZWVrLmluL3dw/LWNvbnRlbnQvdXBs/b2Fkcy9kcC1pbnN0/YWdyYW0tZHAtZm9y/LWdpcmxzLmpwZw" alt="" />
                </div>

                <div className="h-[3vw] w-[20vw] text-white text-[1.5vw] flex items-center justify-center font-bold mt-2">
                    <h1 className="flex w-full h-full uppercase items-center justify-center">{userName}</h1>
                </div>
            </div>

            <div className="flex w-full px-8 flex-col justify-start gap-15 mt-8">
                <div className=' text-white text-[1.5vw] p-2 rounded-[5px] cursor-pointer hover:text-blue-600 hover:font-bold hover:scale-[1.05] transition-all flex gap-2'>
                    <svg className="h-[2vw] w-[2vw]" stroke="currentColor" fill="currentColor" stroke-width="0" aria-hidden="true" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" width="60" height="60"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/></svg>
                    <h2>Home</h2>
                </div>

                <div className=' text-white text-[1.5vw] p-2 rounded-[5px] cursor-pointer hover:text-blue-600 hover:font-bold hover:scale-[1.05] transition-all flex gap-2'>
                    <svg className="h-[2vw] w-[2vw]" stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" width="60" height="60"><path d="M200.4 27.39L180.9 183h42.8l49.1-146.57-72.4-9.04zm91.7 8L242.7 183l149.7.1 34.3-102.61-134.6-45.1zM180 46.03l-71.9 7.84L122.2 183h40.7L180 46.03zM64 153c-11.5 0-19.18 8.8-21.27 17.2-1.04 4.2-.45 7.6.73 9.5 1.17 1.8 2.79 3.3 8.54 3.3h52.1l-3.3-30H64zm357.4 0l-10 30h47.5c-2.6-5-3.7-10.3-3-15.6.7-5.2 2.7-9.9 5.3-14.4h-39.8zM41 201v246.9c0 5.1 2.79 11.1 7.37 15.7C52.96 468.2 59 471 64 471l384 .1c5 0 11-2.8 15.6-7.4 4.6-4.6 7.4-10.6 7.4-15.7v-71h-87c-44 0-44-82 0-82h87v-93.9L41 201zm343 112c-20 0-20 46 0 46h22.3c-9-3.8-15.3-12.7-15.3-23s6.3-19.2 15.3-23H384zm41.7 0c9 3.8 15.3 12.7 15.3 23s-6.3 19.2-15.3 23H487v-46h-61.3zm-9.7 16c-4 0-7 3-7 7s3 7 7 7 7-3 7-7-3-7-7-7z"/></svg>
                    <h2>Expenses</h2>
                </div>

                <div className=' text-white text-[1.5vw] p-2 rounded-[5px] cursor-pointer hover:text-blue-600 hover:font-bold hover:scale-[1.05] transition-all flex gap-2'>
                    <svg className="h-[2vw] w-[2vw]" stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="60" height="60"><path fill="none" d="M0 0h24v24H0z"/><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6"/></svg>
                    <h2>Setting</h2>
                </div>

                <div className=' text-white text-[1.5vw] p-2 rounded-[5px] cursor-pointer hover:text-blue-600 hover:font-bold hover:scale-[1.05] transition-all flex gap-2'>
                    <svg className="h-[2vw] w-[2vw]"  stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" width="60" height="60"><path d="M391 480c-19.52 0-46.94-7.06-88-30-49.93-28-88.55-53.85-138.21-103.38C116.91 298.77 93.61 267.79 61 208.45c-36.84-67-30.56-102.12-23.54-117.13C45.82 73.38 58.16 62.65 74.11 52a176.3 176.3 0 0 1 28.64-15.2c1-.43 1.93-.84 2.76-1.21 4.95-2.23 12.45-5.6 21.95-2 6.34 2.38 12 7.25 20.86 16 18.17 17.92 43 57.83 52.16 77.43 6.15 13.21 10.22 21.93 10.23 31.71 0 11.45-5.76 20.28-12.75 29.81-1.31 1.79-2.61 3.5-3.87 5.16-7.61 10-9.28 12.89-8.18 18.05 2.23 10.37 18.86 41.24 46.19 68.51s57.31 42.85 67.72 45.07c5.38 1.15 8.33-.59 18.65-8.47 1.48-1.13 3-2.3 4.59-3.47 10.66-7.93 19.08-13.54 30.26-13.54h.06c9.73 0 18.06 4.22 31.86 11.18 18 9.08 59.11 33.59 77.14 51.78 8.77 8.84 13.66 14.48 16.05 20.81 3.6 9.53.21 17-2 22-.37.83-.78 1.74-1.21 2.75a176.5 176.5 0 0 1-15.29 28.58c-10.63 15.9-21.4 28.21-39.38 36.58A67.4 67.4 0 0 1 391 480"/></svg>

                    <h2>Support</h2>
                </div>
            </div>
        </div>
    )
}