import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import CreatePage from './pages/CreatePage'
import PreviewPage from './pages/PreviewPage'
import MyFormsPage from './pages/MyFormsPage'

export default function App() {
  const navigate = useNavigate()
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="sticky" color="default" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, cursor: 'pointer' }} onClick={() => navigate('/create')}>
            Dynamic Form Builder
          </Typography>
          <Button component={Link} to="/create">Create</Button>
          <Button component={Link} to="/preview">Preview</Button>
          <Button component={Link} to="/myforms">My Forms</Button>
        </Toolbar>
      </AppBar>
      <Container sx={{ py: 3 }}>
        <Routes>
          <Route path="/" element={<CreatePage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/preview" element={<PreviewPage />} />
          <Route path="/myforms" element={<MyFormsPage />} />
          <Route path="*" element={<Typography>Not found</Typography>} />
        </Routes>
      </Container>
    </Box>
  )
}
