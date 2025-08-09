import { IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip } from '@mui/material'
import VisibilityIcon from '@mui/icons-material/Visibility'
import dayjs from 'dayjs'
import { useAppDispatch, useAppSelector } from '../hooks'
import { loadExistingForm } from '../store/formBuilderSlice'
import { useNavigate } from 'react-router-dom'

export default function MyFormsPage() {
  const forms = useAppSelector(s => s.forms.items)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const open = (id: string) => {
    const f = forms.find(x => x.id === id)
    if (f) {
      dispatch(loadExistingForm(f))
      navigate('/preview')
    }
  }

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Created</TableCell>
            <TableCell align="right">Open</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {forms.map(f => (
            <TableRow key={f.id} hover>
              <TableCell>{f.name}</TableCell>
              <TableCell>{dayjs(f.createdAt).format('YYYY-MM-DD HH:mm')}</TableCell>
              <TableCell align="right">
                <Tooltip title="Preview">
                  <IconButton onClick={() => open(f.id)}><VisibilityIcon /></IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
