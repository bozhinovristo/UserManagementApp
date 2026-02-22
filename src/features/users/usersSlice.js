import { createAsyncThunk, createSlice, nanoid } from '@reduxjs/toolkit'

export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users')
  if (!response.ok) {
    throw new Error('Failed to fetch users')
  }
  return response.json()
})

const normalizeUser = (user) => ({
  id: user.id ?? nanoid(),
  name: user.name?.trim() ?? '',
  email: user.email?.trim() ?? '',
  phone: user.phone ?? '',
  website: user.website ?? '',
  company: {
    name: user.company?.name ?? user.company ?? '',
  },
  address: {
    street: user.address?.street ?? '',
    suite: user.address?.suite ?? '',
    city: user.address?.city ?? '',
    zipcode: user.address?.zipcode ?? '',
  },
})

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    userAdded: {
      reducer(state, action) {
        state.items.unshift(action.payload)
      },
      prepare(user) {
        return { payload: normalizeUser(user) }
      },
    },
    userUpdated(state, action) {
      const updated = normalizeUser(action.payload)
      const index = state.items.findIndex(
        (user) => String(user.id) === String(updated.id),
      )
      if (index !== -1) {
        state.items[index] = updated
      }
    },
    userDeleted(state, action) {
      state.items = state.items.filter(
        (user) => String(user.id) !== String(action.payload),
      )
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload.map(normalizeUser)
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error?.message ?? 'Unable to load users'
      })
  },
})

export const { userAdded, userUpdated, userDeleted } = usersSlice.actions

export const selectAllUsers = (state) => state.users.items
export const selectUsersStatus = (state) => state.users.status
export const selectUsersError = (state) => state.users.error
export const selectUserById = (state, userId) =>
  state.users.items.find((user) => String(user.id) === String(userId))

export default usersSlice.reducer
