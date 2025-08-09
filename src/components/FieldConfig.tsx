import { Box, Checkbox, FormControlLabel, Stack, TextField, Typography, Divider, Button } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../hooks'
import { updateField, updateFieldOptions } from '../store/formBuilderSlice'
import { FieldSchema, OptionItem } from '../types'

export default function FieldConfig() {
  const dispatch = useAppDispatch()
  const selectedId = useAppSelector(s => s.formBuilder.selectedFieldId)
  const field = useAppSelector(s => s.formBuilder.current.fields.find(f => f.id === selectedId))

  if (!field) {
    return <Typography color="text.secondary">Select a field to configure.</Typography>
  }

  const onPatch = (patch: Partial<FieldSchema>) =>
    dispatch(updateField({ id: field.id, patch }))

  const optionString = (field.options ?? []).map(o => `${o.label}:${o.value}`).join('\n')

  const onOptionsChange = (s: string) => {
    const lines = s.split('\n').map(l => l.trim()).filter(Boolean)
    const options: OptionItem[] = lines.map((line, idx) => {
      const [label, value] = line.split(':')
      return { id: String(idx+1), label: label?.trim() ?? '', value: (value ?? label ?? '').trim() }
    })
    dispatch(updateFieldOptions({ id: field.id, options }))
  }

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2 }}>Field Configuration</Typography>
      <Stack spacing={2}>
        <TextField
          label="Label"
          value={field.label}
          onChange={(e) => onPatch({ label: e.target.value })}
          fullWidth
        />
        {field.type !== 'checkbox' && (
          <TextField
            label="Default value"
            value={(field.defaultValue ?? '') as any}
            onChange={(e) => onPatch({ defaultValue: e.target.value })}
            fullWidth
          />
        )}
        {field.type === 'checkbox' && (
          <FormControlLabel
            control={<Checkbox checked={Boolean(field.defaultValue)} onChange={(e) => onPatch({ defaultValue: e.target.checked })} />}
            label="Default checked"
          />
        )}
        <FormControlLabel
          control={<Checkbox checked={field.required} onChange={(e) => onPatch({ required: e.target.checked, validations: { ...(field.validations ?? {}), notEmpty: e.target.checked } })} />}
          label="Required"
        />

        <Divider />

        <Typography variant="subtitle1">Validation Rules</Typography>
        <Stack direction="row" spacing={2}>
          <TextField
            label="Min length"
            type="number"
            value={field.validations?.minLength ?? ''}
            onChange={(e) => onPatch({ validations: { ...(field.validations ?? {}), minLength: e.target.value === '' ? undefined : Number(e.target.value) } })}
          />
          <TextField
            label="Max length"
            type="number"
            value={field.validations?.maxLength ?? ''}
            onChange={(e) => onPatch({ validations: { ...(field.validations ?? {}), maxLength: e.target.value === '' ? undefined : Number(e.target.value) } })}
          />
        </Stack>
        <FormControlLabel
          control={<Checkbox checked={Boolean(field.validations?.isEmail)} onChange={(e) => onPatch({ validations: { ...(field.validations ?? {}), isEmail: e.target.checked } })} />}
          label="Email format"
        />
        <FormControlLabel
          control={<Checkbox checked={Boolean(field.validations?.isPassword)} onChange={(e) => onPatch({ validations: { ...(field.validations ?? {}), isPassword: e.target.checked } })} />}
          label="Password rule (≥8 chars & 1 number)"
        />

        {(field.type === 'select' || field.type === 'radio') && (
          <>
            <Divider />
            <Typography variant="subtitle1">Options (one per line as Label:Value)</Typography>
            <TextField
              label="Options"
              multiline
              minRows={4}
              value={optionString}
              onChange={(e) => onOptionsChange(e.target.value)}
              placeholder={"Red:red\nBlue:blue"}
            />
          </>
        )}

        <Divider />

        <Typography variant="subtitle1">Derived Field</Typography>
        <Typography variant="body2" color="text.secondary">
          Select parent fields and provide a JS expression using their IDs as variables.
        </Typography>
        <ParentSelector fieldId={field.id} />
        <TextField
          label="Expression"
          value={field.derived?.expression ?? ''}
          onChange={(e) => onPatch({ derived: { parentFieldIds: field.derived?.parentFieldIds ?? [], expression: e.target.value } })}
          fullWidth
        />

        <Box>
          <Button variant="outlined" onClick={() => onPatch({ derived: null })}>Clear derived</Button>
        </Box>
      </Stack>
    </Box>
  )
}

function ParentSelector({ fieldId }: { fieldId: string }) {
  const dispatch = useAppDispatch()
  const form = useAppSelector(s => s.formBuilder.current)
  const field = form.fields.find(f => f.id === fieldId)!
  const selected = field.derived?.parentFieldIds ?? []

  const toggle = (id: string) => {
    const set = new Set(selected)
    if (set.has(id)) set.delete(id); else set.add(id)
    dispatch(updateField({ id: fieldId, patch: { derived: { parentFieldIds: Array.from(set), expression: field.derived?.expression ?? '' } } }))
  }

  return (
    <Stack>
      {form.fields.filter(f => f.id !== fieldId).map(f => (
        <FormControlLabel
          key={f.id}
          control={<Checkbox checked={selected.includes(f.id)} onChange={() => toggle(f.id)} />}
          label={`${f.label} (${f.type})`}
        />
      ))}
    </Stack>
  )
}
