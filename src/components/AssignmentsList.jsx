import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getAllEntries, deleteEntry } from '../firebase/firestore'

export default function AssignmentsList(){
  const { user } = useAuth()
  const [items, setItems] = useState([])

  useEffect(()=>{
    let mounted = true
    async function load(){
      if(!user) return
      const all = await getAllEntries(user.uid)
      if(mounted) setItems(all)
    }
    load()
    return () => { mounted = false }
  },[user])

  async function handleDelete(id){
    if(!user) return
    await deleteEntry(user.uid, id)
    setItems(prev => prev.filter(i=>i.id!==id))
  }

  if(!items.length) return <div className="text-sm text-gray-600">No entries yet.</div>

  return (
    <div className="space-y-3">
      {items.map(it => (
        <div key={it.id} className="p-3 border rounded flex justify-between items-start">
          <div>
            <div className="font-semibold">{it.name} <span className="text-xs text-gray-500">({it.type})</span></div>
            <div className="text-sm text-gray-600">{it.course || it.instructor || ''}</div>
            {it.type === 'assignment' && (
              <div className="text-sm text-gray-700">{it.pointsScored}/{it.maxPoints} pts • weight {it.weight}%</div>
            )}
          </div>
          <div className="flex flex-col items-end">
            <div className="text-xs text-gray-500">{it.dueDate || it.date || ''}</div>
            <button onClick={()=>handleDelete(it.id)} className="text-red-600 text-sm mt-2">Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}
