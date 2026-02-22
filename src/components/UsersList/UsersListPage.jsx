import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import AddUserForm from '../AddUserForm/AddUserForm'
import EditUserDialog from '../EditUserDialog/EditUserDialog'
import {
  fetchUsers,
  selectAllUsers,
  selectUsersError,
  selectUsersStatus,
  userDeleted,
} from '../../features/users/usersSlice'
import './UsersListPage.css'

const sortOptions = [
  { value: 'recent', label: 'Recently added' },
  { value: 'name', label: 'Name' },
  { value: 'email', label: 'Email' },
  { value: 'company', label: 'Company' },
]

const getSortableValue = (user, key) => {
  if (key === 'company') {
    return user.company?.name ?? ''
  }
  return user[key] ?? ''
}

export default function UsersListPage() {
  const dispatch = useDispatch()
  const users = useSelector(selectAllUsers)
  const status = useSelector(selectUsersStatus)
  const error = useSelector(selectUsersError)

  const [searchTerm, setSearchTerm] = useState('')
  const [sortKey, setSortKey] = useState('recent')
  const [sortDirection, setSortDirection] = useState('asc')
  const [editingUser, setEditingUser] = useState(null)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchUsers())
    }
  }, [status, dispatch])

  const filteredUsers = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) {
      return users
    }
    return users.filter((user) => {
      const name = user.name?.toLowerCase() ?? ''
      const email = user.email?.toLowerCase() ?? ''
      return name.includes(term) || email.includes(term)
    })
  }, [users, searchTerm])

  const sortedUsers = useMemo(() => {
    if (sortKey === 'recent') {
      return filteredUsers
    }
    const sorted = [...filteredUsers].sort((a, b) => {
      const aValue = getSortableValue(a, sortKey).toLowerCase()
      const bValue = getSortableValue(b, sortKey).toLowerCase()
      return aValue.localeCompare(bValue)
    })
    if (sortDirection === 'desc') {
      sorted.reverse()
    }
    return sorted
  }, [filteredUsers, sortKey, sortDirection])

  const handleDelete = (userId) => {
    dispatch(userDeleted(userId))
  }

  const handleSortChange = (event) => {
    setSortKey(event.target.value)
  }

  const handleDirectionToggle = () => {
    setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))
  }

  return (
    <div className="users-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">User list</h2>
          <p className="page-subtitle">
            Search, sort, update, and delete users from one place.
          </p>
        </div>
        <div className="summary-pill">
          <span className="summary-count">{filteredUsers.length}</span>
          <span className="summary-label">users</span>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-4">
          <AddUserForm />
        </div>
        <div className="col-12 col-lg-8">
          <section className="panel">
            <div className="panel-header">
              <h3 className="panel-title">Browse users</h3>
              <p className="panel-subtitle">
                Data is fetched from JSONPlaceholder and stored in Redux state.
              </p>
            </div>

            <div className="filters row g-3 align-items-end">
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="search">
                  Search by name or email
                </label>
                <input
                  id="search"
                  className="form-control"
                  placeholder="Try 'Leanne' or '@gmail.com'"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label" htmlFor="sortKey">
                  Sort by
                </label>
                <select
                  id="sortKey"
                  className="form-select"
                  value={sortKey}
                  onChange={handleSortChange}
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-12 col-md-2">
                <button
                  className="btn btn-outline-secondary w-100"
                  type="button"
                  onClick={handleDirectionToggle}
                  disabled={sortKey === 'recent'}
                >
                  {sortDirection === 'asc' ? (
                    <>
                      Asc <i className="bi bi-arrow-up" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      Desc <i className="bi bi-arrow-down" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {status === 'loading' ? (
              <div className="status-card">Loading users...</div>
            ) : null}
            {status === 'failed' ? (
              <div className="alert alert-danger mt-3">{error}</div>
            ) : null}

            {status === 'succeeded' ? (
              <div className="table-responsive mt-3">
                {sortedUsers.length === 0 ? (
                  <div className="status-card">
                    No users match your search.
                  </div>
                ) : (
                  <table className="table table-hover align-middle">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Company</th>
                        <th className="text-end">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedUsers.map((user) => (
                        <tr key={user.id}>
                          <td>
                            <Link
                              className="user-link"
                              to={`/users/${user.id}`}
                            >
                              {user.name}
                            </Link>
                          </td>
                          <td>{user.email}</td>
                          <td>{user.company?.name ?? '-'}</td>
                          <td className="text-end">
                            <div className="d-flex gap-2 justify-content-end">
                              <Link
                                className="btn btn-sm btn-outline-primary"
                                to={`/users/${user.id}`}
                              >
                                View
                              </Link>
                              <button
                                className="btn btn-sm btn-outline-secondary"
                                type="button"
                                onClick={() => setEditingUser(user)}
                              >
                                Edit
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                type="button"
                                onClick={() => handleDelete(user.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            ) : null}
          </section>
        </div>
      </div>

      {editingUser ? (
        <EditUserDialog
          key={editingUser.id}
          open
          user={editingUser}
          onClose={() => setEditingUser(null)}
        />
      ) : null}
    </div>
  )
}
