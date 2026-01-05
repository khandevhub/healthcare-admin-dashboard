import { Typography, List, ListItem, ListItemText } from '@mui/material'
import { useGetAppointmentsQuery, useGetUsersQuery } from '../services/api'

const Appointments = () => {
  const { data: appointments, isLoading, error } = useGetAppointmentsQuery()
  const { data: users } = useGetUsersQuery()

  if (isLoading) return <p>Loading appointments...</p>
  if (error) return <p>Error loading appointments</p>

  const getFakeDate = (id: number) => {
    const baseDate = new Date('2025-01-01')
    baseDate.setDate(baseDate.getDate() + id)
    return baseDate.toDateString()
  }

  const getPatientName = (id: number) => {
    if (!users) return 'Unknown Patient'
    const user = users[id % users.length]
    return user?.name ?? 'Unknown Patient'
  }

  return (
    <>
      <Typography variant="h5" gutterBottom>
        Appointments
      </Typography>

      <List>
        {appointments?.slice(0, 10).map((appt) => (
          <ListItem key={appt.id}>
            <ListItemText
              primary={getPatientName(appt.id)}
              secondary={`Appointment on ${getFakeDate(appt.id)}`}
            />
          </ListItem>
        ))}
      </List>
    </>
  )
}

export default Appointments

