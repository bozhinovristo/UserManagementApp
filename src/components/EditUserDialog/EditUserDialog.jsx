import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { userUpdated } from '../../features/users/usersSlice'
import './EditUserDialog.css'

const buildFormState = (user) => ({
  id: user?.id ?? '',
  name: user?.name ?? '',
  email: user?.email ?? '',
  company: user?.company?.name ?? '',
  phone: user?.phone ?? '',
  website: user?.website ?? '',
  street: user?.address?.street ?? '',
  suite: user?.address?.suite ?? '',
  city: user?.address?.city ?? '',
  zipcode: user?.address?.zipcode ?? '',
})

export default function EditUserDialog({ open, onClose, user }) {
  const dispatch = useDispatch()
  const [form, setForm] = useState(() => buildFormState(user))
  const [errors, setErrors] = useState({})

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim()) {
      nextErrors.name = 'Name is required'
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Email is required'
    } else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address'
    }
    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    dispatch(
      userUpdated({
        id: form.id,
        name: form.name,
        email: form.email,
        company: { name: form.company || 'Independent' },
        phone: form.phone,
        website: form.website,
        address: {
          street: form.street,
          suite: form.suite,
          city: form.city,
          zipcode: form.zipcode,
        },
      }),
    )

    onClose()
  }

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  if (!open) {
    return null
  }

  return (
    <div className="modal-backdrop-custom" onClick={handleBackdropClick}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-user-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <h3 id="edit-user-title" className="modal-title">
            Edit user
          </h3>
          <button
            type="button"
            className="btn-close"
            aria-label="Close"
            onClick={onClose}
          />
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="modal-body">
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="edit-name">
                  Full name
                </label>
                <input
                  id="edit-name"
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  value={form.name}
                  onChange={handleChange('name')}
                  required
                />
                {errors.name ? (
                  <div className="invalid-feedback">{errors.name}</div>
                ) : null}
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="edit-email">
                  Email
                </label>
                <input
                  id="edit-email"
                  type="email"
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  value={form.email}
                  onChange={handleChange('email')}
                  required
                />
                {errors.email ? (
                  <div className="invalid-feedback">{errors.email}</div>
                ) : null}
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="edit-company">
                  Company
                </label>
                <input
                  id="edit-company"
                  className="form-control"
                  value={form.company}
                  onChange={handleChange('company')}
                />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="edit-phone">
                  Phone
                </label>
                <input
                  id="edit-phone"
                  className="form-control"
                  value={form.phone}
                  onChange={handleChange('phone')}
                />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="edit-website">
                  Website
                </label>
                <input
                  id="edit-website"
                  className="form-control"
                  value={form.website}
                  onChange={handleChange('website')}
                />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="edit-street">
                  Street
                </label>
                <input
                  id="edit-street"
                  className="form-control"
                  value={form.street}
                  onChange={handleChange('street')}
                />
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label" htmlFor="edit-suite">
                  Suite
                </label>
                <input
                  id="edit-suite"
                  className="form-control"
                  value={form.suite}
                  onChange={handleChange('suite')}
                />
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label" htmlFor="edit-city">
                  City
                </label>
                <input
                  id="edit-city"
                  className="form-control"
                  value={form.city}
                  onChange={handleChange('city')}
                />
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label" htmlFor="edit-zipcode">
                  Zip code
                </label>
                <input
                  id="edit-zipcode"
                  className="form-control"
                  value={form.zipcode}
                  onChange={handleChange('zipcode')}
                />
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save changes
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
