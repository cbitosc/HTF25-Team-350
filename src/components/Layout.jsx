import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Layout({ children, onNew }){
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        <aside className="w-64 bg-white border-r min-h-screen p-4">
          <h2 className="text-xl font-bold mb-6">Student Dashboard</h2>
          <nav className="space-y-2">
            <Link to="/dashboard" className="block p-2 rounded hover:bg-gray-100">Dashboard</Link>
            <button onClick={onNew} className="block p-2 rounded w-full text-left hover:bg-gray-100">New Entry</button>
            <Link to="#" className="block p-2 rounded hover:bg-gray-100">Assignments</Link>
            <Link to="#" className="block p-2 rounded hover:bg-gray-100">Grades</Link>
            <Link to="#" className="block p-2 rounded hover:bg-gray-100">Deadlines</Link>
          </nav>
          <div className="mt-8 border-t pt-4">
            <div className="text-sm">{user?.email}</div>
            <button onClick={logout} className="mt-2 text-red-600 text-sm">Sign out</button>
          </div>
        </aside>
        <main className="flex-1">
          <header className="bg-white p-4 border-b">
            <div className="flex items-center justify-between">
              <h1 className="text-lg font-semibold">Overview</h1>
            </div>
          </header>
          <div>{children}</div>
        </main>
      </div>
    </div>
  )
}
