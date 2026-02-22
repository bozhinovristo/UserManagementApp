import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import {
  fetchUsers,
  selectUserById,
  selectUsersStatus,
} from '../../features/users/usersSlice'
import './UserDetailsPage.css'

export default function UserDetailsPage() {
  const { userId } = useParams()
  const dispatch = useDispatch()
  const status = useSelector(selectUsersStatus)
  const user = useSelector((state) => selectUserById(state, userId))

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchUsers())
    }
  }, [status, dispatch])

  if (status === 'loading' && !user) {
    return <div className="status-card">Loading user details...</div>
  }

  if (!user && status === 'succeeded') {
    return (
      <section className="panel">
        <h2 className="panel-title">User not found</h2>
        <p className="panel-subtitle">
          We could not find that user in the directory.
        </p>
        <Link className="btn btn-outline-primary" to="/">
          Back to users
        </Link>
      </section>
    )
  }

  if (!user) {
    return null
  }

  const website = user.website ?? ''
  const websiteHref =
    website && website.startsWith('http') ? website : `https://${website}`

  return (
    <section className="panel details-panel">
      <div className="details-header">
        <div>
          <p className="eyebrow">User details</p>
          <h2 className="page-title">{user.name}</h2>
          <p className="page-subtitle">{user.company?.name ?? '-'}</p>
        </div>
        <Link className="btn btn-outline-primary" to="/">
          Back to users
        </Link>
      </div>

      <div className="details-grid">
        <div className="details-card">
          <h3>Contact</h3>
          <p className="details-row">
            <span className="details-label">Email</span>
            <span className="details-value">{user.email}</span>
          </p>
          <p className="details-row">
            <span className="details-label">Phone</span>
            <span className="details-value">{user.phone || 'Not provided'}</span>
          </p>
          <p className="details-row">
            <span className="details-label">Website</span>
            {website ? (
              <a href={websiteHref} target="_blank" rel="noreferrer">
                {website}
              </a>
            ) : (
              <span className="details-value">Not provided</span>
            )}
          </p>
        </div>
        <div className="details-card">
          <h3>Address</h3>
          <p className="details-row">
            <span className="details-label">Street</span>
            <span className="details-value">{user.address?.street || '-'}</span>
          </p>
          <p className="details-row">
            <span className="details-label">Suite</span>
            <span className="details-value">{user.address?.suite || '-'}</span>
          </p>
          <p className="details-row">
            <span className="details-label">City</span>
            <span className="details-value">{user.address?.city || '-'}</span>
          </p>
          <p className="details-row">
            <span className="details-label">Zipcode</span>
            <span className="details-value">{user.address?.zipcode || '-'}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
