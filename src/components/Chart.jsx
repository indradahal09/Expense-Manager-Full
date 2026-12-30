import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';
import axios from 'axios'
import { useEffect, useState } from 'react';



export default function Chart() {

  const [data, setData] = useState(
    [
      { month: 'Jan', expense: 0 },
      { month: 'Feb', expense: 0 },
      { month: 'Mar', expense: 0 },
      { month: 'Apr', expense: 0 },
      { month: 'May', expense: 0 },
      { month: 'Jun', expense: 0 },
      { month: 'Jul', expense: 0 },
      { month: 'Aug', expense: 0 },
      { month: 'Sep', expense: 0 },
      { month: 'Oct', expense: 0 },
      { month: 'Nov', expense: 0 },
      { month: 'Dec', expense: 0 }
    ]
  )

  useEffect(() => {
    const newData = data.map(async (items) => {
      return await axios.get(`https://expensemanager-6xdx.onrender.com/${items.month}/expense`)
        .then((res) => {
          return {month: items.month, expense: res.data}
        })
    })

    Promise.all(newData) 
      .then((res) => setData(res))
  }, [data])

  return (
    <BarChart
      style={{ width: '100%', maxWidth: '100vw', maxHeight: '20vh', aspectRatio: 1.618 }}
      responsive
      data={data}
      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
    >
      {/* Every SVG presentation attribute is available as a prop. */}
      <CartesianGrid stroke="#94a3b8" strokeDasharray="5 5" strokeOpacity={0.5} />
      <XAxis dataKey="month" stroke="#e11d48" />
      <YAxis stroke="#e11d48" strokeWidth={2} />
      {/* Tooltip is HTML, so it takes `style` and `className` rather than SVG attributes. */}
      <Tooltip defaultIndex={2} />
      <Bar
        dataKey="expense"
        fill="#0ea5e9"
        fillOpacity={0.85}
        stroke="#0369a1"
        strokeWidth={2}
        radius={4}
        barSize={30}
      />
      <RechartsDevtools />
    </BarChart>
  );
}
