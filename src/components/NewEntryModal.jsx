import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { addEntry } from '../firebase/firestore'

function nowIso(){ return new Date().toISOString() }

export default function NewEntryModal({ onClose }){
  const { user } = useAuth()
  const [category,setCategory] = useState('assignment')
  const [form,setForm] = useState({ name:'', course:'', dueDate:'', maxPoints:'', pointsScored:'', weight:'', date:'', type:'', instructor:'', targetGrade:'' })
  const [error,setError] = useState(null)

  function handleChange(e){
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }

  async function handleSubmit(e){
    e.preventDefault()
    setError(null)
    if(!user) { setError('Not signed in'); return }

    const base = { createdAt: nowIso(), category }

    let payload = {}
    if(category === 'assignment'){
      payload = {
        ...base,
        type: 'assignment',
        name: form.name,
        course: form.course,
        dueDate: form.dueDate,
        maxPoints: Number(form.maxPoints || 0),
        pointsScored: Number(form.pointsScored || 0),
        weight: Number(form.weight || 0)
      }
    } else if(category === 'deadline'){
      payload = {
        ...base,
        type: 'deadline',
        name: form.name,
        course: form.course,
        date: form.date,
        deadlineType: form.type
      }
    } else if(category === 'course'){
      payload = {
        ...base,
        type: 'course',
        name: form.name,
        instructor: form.instructor,
        targetGrade: form.targetGrade
      }
    }

    try{
      await addEntry(user.uid, payload)
      onClose()
    }catch(err){ setError(err.message) }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-white p-6 rounded">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">New Entry</h3>
          <button onClick={onClose} className="text-gray-600">Close</button>
        </div>
        {error && <div className="text-red-600 mb-2">{error}</div>}
        <div className="mb-4">
          <label className="block text-sm">Category</label>
          <select value={category} onChange={e=>setCategory(e.target.value)} className="mt-1 p-2 border rounded">
            <option value="assignment">Assignment/Exam</option>
            <option value="deadline">Deadline</option>
            <option value="course">Course</option>
          </select>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="w-full p-2 border rounded" />
          </div>

          {(category === 'assignment' || category === 'deadline') && (
            <input name="course" value={form.course} onChange={handleChange} placeholder="Course" className="w-full p-2 border rounded" />
          )}

          {category === 'assignment' && (
            <div className="grid grid-cols-2 gap-2">
              <input name="dueDate" value={form.dueDate} onChange={handleChange} type="date" className="p-2 border rounded" />
              <input name="maxPoints" value={form.maxPoints} onChange={handleChange} placeholder="Max Points" className="p-2 border rounded" />
              <input name="pointsScored" value={form.pointsScored} onChange={handleChange} placeholder="Points Scored" className="p-2 border rounded" />
              <input name="weight" value={form.weight} onChange={handleChange} placeholder="Weight (percent)" className="p-2 border rounded" />
            </div>
          )}

          {category === 'deadline' && (
            <div className="grid grid-cols-2 gap-2">
              <input name="date" value={form.date} onChange={handleChange} type="date" className="p-2 border rounded" />
              <select name="type" value={form.type} onChange={handleChange} className="p-2 border rounded">
                <option value="Exam">Exam</option>
                <option value="Project">Project</option>
                <option value="Other">Other</option>
              </select>
            </div>
          )}

          {category === 'course' && (
            <div className="grid grid-cols-1 gap-2">
              <input name="instructor" value={form.instructor} onChange={handleChange} placeholder="Instructor" className="p-2 border rounded" />
              <input name="targetGrade" value={form.targetGrade} onChange={handleChange} placeholder="Target Grade (e.g., 90)" className="p-2 border rounded" />
            </div>
          )}

          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2">Cancel</button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
          </div>
        </form>
      </div>
    </div>
  )
}
