import { Outlet } from 'react-router-dom'
import './AppLayout.css'

export default function AppLayout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container">
          <div className="header-content">
            <span className="header-icon" aria-hidden="true">
              <i className="bi bi-person-circle" />
            </span>
            <div className="header-title">
              <h1>User Management App</h1>
              <p className="lead mt-4">
                Manage your users with search, sorting, and quick edits.
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-4">
        <Outlet />
      </main>
    </div>
  )
}
