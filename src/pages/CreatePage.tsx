import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid2 as Grid, TextField } from '@mui/material'
import FieldList from '../components/FieldList'
import FieldConfig from '../components/FieldConfig'
import { useAppDispatch, useAppSelector } from '../hooks'
import { resetForm, setFormName } from '../store/formBuilderSlice'
import { addForm } from '../store/formsSlice'
import { newId } from '../utils/ids'
import React from 'react';
//import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from '@mui/material';


export default function CreatePage() {
  const dispatch = useAppDispatch()
  const form = useAppSelector(s => s.formBuilder.current)
  const [open, setOpen] = React.useState(false)
  const [name, setName] = React.useState(form.name)

  const handleSave = () => {
    const payload = { ...form, id: newId(), name, createdAt: new Date().toISOString() }
    dispatch(addForm(payload))
    setOpen(false)
    dispatch(resetForm())
  }

  return (
    <Box>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 4 }}>
          <FieldList />
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <FieldConfig />
        </Grid>
      </Grid>

      <Box sx={{ position: 'fixed', bottom: 16, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <Button variant="contained" onClick={() => setOpen(true)}>Save Form</Button>
      </Box>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Save form</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            label="Form name"
            value={name}
            onChange={(e) => { setName(e.target.value); dispatch(setFormName(e.target.value)) }}
            fullWidth
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave} disabled={!name.trim()}>Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
