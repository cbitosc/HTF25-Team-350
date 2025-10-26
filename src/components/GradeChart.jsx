import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getAllEntries } from '../firebase/firestore'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const COLORS = ['#4ade80','#60a5fa','#fbbf24','#fb7185','#9ca3af']

function percentToLetter(p){
  if(p >= 90) return 'A'
  if(p >= 80) return 'B'
  if(p >= 70) return 'C'
  if(p >= 60) return 'D'
  return 'F'
}

export default function GradeChart(){
  const { user } = useAuth()
  const [data, setData] = useState([])

  useEffect(()=>{
    async function load(){
      if(!user) return
      const all = await getAllEntries(user.uid)
      const assignments = all.filter(a => a.type === 'assignment')
      const counts = { A:0,B:0,C:0,D:0,F:0 }
      assignments.forEach(a => {
        const pct = a.maxPoints ? (a.pointsScored / a.maxPoints) * 100 : 0
        const letter = percentToLetter(pct)
        counts[letter] = (counts[letter] || 0) + 1
      })
      const chartData = Object.keys(counts).map((k,i)=>({ name: k, value: counts[k], color: COLORS[i] }))
      setData(chartData)
    }
    load()
  },[user])

  if(!data.length) return <div className="text-sm text-gray-600">No grade data yet.</div>

  return (
    <div style={{ width: '100%', height: 240 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={40} outerRadius={80} label>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
