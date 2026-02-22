import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { userAdded } from '../../features/users/usersSlice'
import './AddUserForm.css'

const initialFormState = {
  name: '',
  email: '',
  company: '',
  phone: '',
  website: '',
  street: '',
  suite: '',
  city: '',
  zipcode: '',
}

export default function AddUserForm() {
  const dispatch = useDispatch()
  const [form, setForm] = useState(initialFormState)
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
      userAdded({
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

    setForm(initialFormState)
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2 className="panel-title">Add a new user</h2>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="row g-3">
          <div className="col-12 col-md-6">
            <label className="form-label" htmlFor="name">
              Full name
            </label>
            <input
              id="name"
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
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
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
            <label className="form-label" htmlFor="company">
              Company
            </label>
            <input
              id="company"
              className="form-control"
              value={form.company}
              onChange={handleChange('company')}
            />
          </div>
          <div className="col-12 col-md-6">
            <label className="form-label" htmlFor="phone">
              Phone
            </label>
            <input
              id="phone"
              className="form-control"
              value={form.phone}
              onChange={handleChange('phone')}
            />
          </div>
          <div className="col-12 col-md-6">
            <label className="form-label" htmlFor="website">
              Website
            </label>
            <input
              id="website"
              className="form-control"
              value={form.website}
              onChange={handleChange('website')}
            />
          </div>
          <div className="col-12 col-md-6">
            <label className="form-label" htmlFor="street">
              Street
            </label>
            <input
              id="street"
              className="form-control"
              value={form.street}
              onChange={handleChange('street')}
            />
          </div>
          <div className="col-12 col-md-4">
            <label className="form-label" htmlFor="suite">
              Suite
            </label>
            <input
              id="suite"
              className="form-control"
              value={form.suite}
              onChange={handleChange('suite')}
            />
          </div>
          <div className="col-12 col-md-4">
            <label className="form-label" htmlFor="city">
              City
            </label>
            <input
              id="city"
              className="form-control"
              value={form.city}
              onChange={handleChange('city')}
            />
          </div>
          <div className="col-12 col-md-4">
            <label className="form-label" htmlFor="zipcode">
              Zip code
            </label>
            <input
              id="zipcode"
              className="form-control"
              value={form.zipcode}
              onChange={handleChange('zipcode')}
            />
          </div>
        </div>

        <div className="d-flex justify-content-end mt-3">
          <button className="btn btn-primary" type="submit">
            Add user
          </button>
        </div>
      </form>
    </section>
  )
}
