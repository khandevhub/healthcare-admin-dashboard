import { Container, AppBar, Toolbar, Typography, Button } from '@mui/material'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

interface LayoutProps {
  children: ReactNode
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Healthcare Admin
          </Typography>

          <Button color="inherit" component={Link} to="/">
            Dashboard
          </Button>

          <Button color="inherit" component={Link} to="/patients">
            Patients
          </Button>
          <Button color="inherit" component={Link} to="/appointments">
            Appointments
          </Button>

        </Toolbar>
      </AppBar>

      <Container sx={{ marginTop: 4 }}>
        {children}
      </Container>
    </>
  )
}

export default Layout

