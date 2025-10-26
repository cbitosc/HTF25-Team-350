import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getAllEntries } from '../firebase/firestore'

export default function UpcomingDeadlines(){
  const { user } = useAuth()
  const [items,setItems] = useState([])

  useEffect(()=>{
    async function load(){
      if(!user) return
      const all = await getAllEntries(user.uid)
      const deadlines = all.filter(a => a.type === 'deadline' || a.type === 'assignment')
      const parsed = deadlines.map(d=>({ ...d, due: new Date(d.date || d.dueDate || d.createdAt) }))
      parsed.sort((a,b)=>a.due - b.due)
      setItems(parsed.slice(0,6))
    }
    load()
  },[user])

  if(!items.length) return <div className="text-sm text-gray-600">No upcoming deadlines.</div>

  return (
    <ul className="space-y-2 text-sm">
      {items.map(it => (
        <li key={it.id} className="flex justify-between items-center">
          <div>
            <div className="font-medium">{it.name}</div>
            <div className="text-gray-500">{it.course || it.instructor}</div>
          </div>
          <div className="text-gray-600 text-sm">{new Date(it.due).toLocaleDateString()}</div>
        </li>
      ))}
    </ul>
  )
}
