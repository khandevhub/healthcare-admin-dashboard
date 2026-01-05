import { useGetUsersQuery } from '../services/api'
import { List, ListItem, ListItemText, Typography } from '@mui/material'

const Patients = () => {
  const { data, isLoading, error } = useGetUsersQuery()

  if (isLoading) return <p>Loading patients...</p>
  if (error) return <p>Error loading patients</p>

  return (
    <>
      <Typography variant="h5" gutterBottom>
        Patients
      </Typography>

      <List>
        {data?.map((user) => (
          <ListItem key={user.id}>
            <ListItemText
              primary={user.name}
              secondary={user.email}
            />
          </ListItem>
        ))}
      </List>
    </>
  )
}

export default Patients
