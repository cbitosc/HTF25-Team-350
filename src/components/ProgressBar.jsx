import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getAllEntries } from '../firebase/firestore'

export default function ProgressBar(){
  const { user } = useAuth()
  const [avg, setAvg] = useState(null)

  useEffect(()=>{
    async function load(){
      if(!user) return
      const all = await getAllEntries(user.uid)
      const assignments = all.filter(a => a.type === 'assignment' && a.maxPoints > 0)
      if(!assignments.length){ setAvg(null); return }
      const weighted = assignments.map(a => ({ pct: (a.pointsScored / a.maxPoints) * 100, weight: a.weight || 1 }))
      const totalWeight = weighted.reduce((s,i)=>s+i.weight,0)
      const weightedAvg = weighted.reduce((s,i)=>s + (i.pct * i.weight),0) / Math.max(totalWeight,1)
      setAvg(Math.round(weightedAvg*100)/100)
    }
    load()
  },[user])

  if(avg === null) return <div className="text-sm text-gray-600">No graded assignments yet.</div>

  return (
    <div>
      <div className="text-sm mb-2">Estimated Average: {avg}%</div>
      <div className="w-full bg-gray-200 rounded h-5 overflow-hidden">
        <div className="h-5 bg-green-500" style={{ width: `${Math.min(100, avg)}%` }}></div>
      </div>
    </div>
  )
}
