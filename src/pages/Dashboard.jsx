import React, { useState } from 'react'
import Layout from '../components/Layout'
import NewEntryModal from '../components/NewEntryModal'
import AssignmentsList from '../components/AssignmentsList'
import GradeChart from '../components/GradeChart'
import ProgressBar from '../components/ProgressBar'
import UpcomingDeadlines from '../components/UpcomingDeadlines'

export default function Dashboard(){
  const [showNew, setShowNew] = useState(false)

  return (
    <Layout onNew={() => setShowNew(true)}>
      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Assignments</h3>
            <AssignmentsList />
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Grade Distribution</h3>
            <GradeChart />
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Overall Progress</h3>
            <ProgressBar />
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Upcoming Deadlines</h3>
            <UpcomingDeadlines />
          </div>
        </div>
      </div>

      {showNew && <NewEntryModal onClose={() => setShowNew(false)} />}
    </Layout>
  )
}
