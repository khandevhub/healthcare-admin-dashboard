import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../store/store'
import { setTitle } from '../store/dashboardSlice'
import { useGetUsersQuery } from '../services/api'

const Dashboard = () => {
  const dispatch = useDispatch()
  const title = useSelector((state: RootState) => state.dashboard.title)

  const { data, isLoading, error } = useGetUsersQuery()

  const changeTitle = () => {
    dispatch(setTitle('Dashboard (Updated via Redux)'))
  }

  return (
    <div>
      <h2>{title}</h2>
      <p>Welcome to the Healthcare Admin Dashboard</p>

      <button onClick={changeTitle}>Change Title</button>

      <h3>Users (Fetched via RTK Query)</h3>

      {isLoading && <p>Loading users...</p>}
      {error && <p>Error loading users</p>}

      {data && (
        <ul>
          {data.slice(0, 5).map((user) => (
            <li key={user.id}>
              {user.name} — {user.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Dashboard

