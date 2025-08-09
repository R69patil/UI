import { TextField } from '@mui/material'
import { FieldSchema } from '../../types'

type Props = {
  field: FieldSchema
  value: any
  onChange: (v: any) => void
  error?: string | null
}

export default function DateControl({ field, value, onChange, error }: Props) {
  return (
    <TextField
      type="date"
      label={field.label}
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value)}
      fullWidth
      InputLabelProps={{ shrink: true }}
      error={Boolean(error)}
      helperText={error ?? ' '}
    />
  )
}
