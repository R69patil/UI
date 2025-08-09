import { Box, Button, Divider, IconButton, List, ListItem, ListItemButton, ListItemText, Stack, Tooltip, Typography } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import DeleteIcon from '@mui/icons-material/Delete'
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward'
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward'
import { FieldSchema, FieldType } from '../types'
import { useAppDispatch, useAppSelector } from '../hooks'
import { addField, removeField, reorderField, selectField } from '../store/formBuilderSlice'

const FIELD_TYPES: FieldType[] = ['text','number','textarea','select','radio','checkbox','date']

export default function FieldList() {
  const dispatch = useAppDispatch()
  const fields = useAppSelector(s => s.formBuilder.current.fields)
  const selected = useAppSelector(s => s.formBuilder.selectedFieldId)

  return (
    <Box>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>Add field</Typography>
      <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap', mb: 2 }}>
        {FIELD_TYPES.map(t => (
          <Button key={t} size="small" variant="outlined" onClick={() => dispatch(addField({ type: t }))}>
            {t}
          </Button>
        ))}
      </Stack>
      <Divider sx={{ mb: 1 }} />
      <Typography variant="subtitle2" sx={{ mb: 1 }}>Fields</Typography>
      <List dense>
        {fields.length === 0 && <ListItem><ListItemText primary="No fields yet. Add from above." /></ListItem>}
        {fields.map((f, idx) => (
          <ListItem key={f.id} disableGutters
            secondaryAction={
              <Box>
                <Tooltip title="Move up"><span>
                  <IconButton size="small" disabled={idx===0} onClick={() => dispatch(reorderField({from: idx, to: idx-1}))}>
                    <ArrowUpwardIcon fontSize="small" />
                  </IconButton>
                </span></Tooltip>
                <Tooltip title="Move down"><span>
                  <IconButton size="small" disabled={idx===fields.length-1} onClick={() => dispatch(reorderField({from: idx, to: idx+1}))}>
                    <ArrowDownwardIcon fontSize="small" />
                  </IconButton>
                </span></Tooltip>
                <Tooltip title="Delete">
                  <IconButton size="small" onClick={() => dispatch(removeField(f.id))}>
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Box>
            }
          >
            <ListItemButton selected={selected===f.id} onClick={() => dispatch(selectField(f.id))}>
              <ListItemText primary={`${idx+1}. ${f.label} (${f.type})`} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  )
}
