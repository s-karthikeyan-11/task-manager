import { Link } from 'react-router-dom'
import { useTasks } from '../context/TaskContext'
import Navbar from '../components/Navbar'
import StatCard from '../components/StatCard'
import CompletionRing from '../components/CompletionRing'

export default function Dashboard() {
  const { stats } = useTasks()

  return (
    <div className="page">
      <Navbar />
      <main className="dashboard">
        <div className="dashboard__header">
          <div>
            <p className="eyebrow">Overview</p>
            <h1>Your task board at a glance</h1>
          </div>
          <Link to="/tasks" className="btn btn--primary">
            Go to tasks
          </Link>
        </div>

        <div className="dashboard__grid">
          <div className="dashboard__ring-card">
            <CompletionRing completed={stats.completed} total={stats.total} />
            <p className="dashboard__ring-caption">
              {stats.total === 0 ? 'No tasks yet — add your first one' : `${stats.completed} of ${stats.total} tasks completed`}
            </p>
          </div>

          <div className="dashboard__stats">
            <StatCard label="Total tasks" value={stats.total} tone="default" />
            <StatCard label="Completed" value={stats.completed} tone="teal" />
            <StatCard label="Pending" value={stats.pending} tone="slate" />
            <StatCard label="High priority" value={stats.highPriority} tone="amber" />
          </div>
        </div>
      </main>
    </div>
  )
}
