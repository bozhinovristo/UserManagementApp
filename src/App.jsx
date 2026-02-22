import { Route, Routes } from 'react-router-dom'
import AppLayout from './components/Layout/AppLayout'
import UsersListPage from './components/UsersList/UsersListPage'
import UserDetailsPage from './components/UserDetails/UserDetailsPage'
import NotFound from './components/NotFound/NotFound'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<UsersListPage />} />
        <Route path="/users/:userId" element={<UserDetailsPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
